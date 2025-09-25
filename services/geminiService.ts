import { GoogleGenAI, Type } from "@google/genai";
import type { LearningContent, VideoSuggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const learningContentSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A concise and accurate title for the video content.",
    },
    summary: {
      type: Type.STRING,
      description: "A detailed, paragraph-long summary of the video's main points.",
    },
    keyTopics: {
      type: Type.ARRAY,
      description: "An array of 3-5 key topics or concepts discussed in the video.",
      items: { type: Type.STRING },
    },
    quiz: {
      type: Type.ARRAY,
      description: "An array of 3 multiple-choice questions based on the video content.",
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING, description: "The question text." },
          options: {
            type: Type.ARRAY,
            description: "An array of 4 strings representing the multiple choice options.",
            items: { type: Type.STRING },
          },
          correctAnswer: { type: Type.STRING, description: "The correct answer from the options." },
          explanation: { type: Type.STRING, description: "A brief explanation for why the answer is correct." },
        },
        required: ["question", "options", "correctAnswer", "explanation"],
      },
    },
    learningGame: {
      type: Type.OBJECT,
      description: "A simple, creative, interactive learning game as a self-contained React component.",
      properties: {
        title: { type: Type.STRING, description: "The title of the learning game (e.g., 'Circuit Builder', 'Photosynthesis Simulator')." },
        description: { type: Type.STRING, description: "A brief, one-sentence explanation of how to interact with the game or visualization."},
        componentCode: { 
          type: Type.STRING, 
          description: "The complete TSX code for a self-contained React functional component named 'InteractiveGame'. It must use TailwindCSS for styling and React hooks for state. It should not contain any imports.",
        },
      },
      required: ["title", "description", "componentCode"],
    },
  },
  required: ["title", "summary", "keyTopics", "quiz", "learningGame"],
};

const videoSuggestionsSchema = {
  type: Type.OBJECT,
  properties: {
    suggestions: {
      type: Type.ARRAY,
      description: "An array of 4-8 relevant educational YouTube video suggestions.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "The concise and engaging title of the video." },
          description: { type: Type.STRING, description: "A brief, one or two-sentence description of the video's content." },
          videoId: { type: Type.STRING, description: "The unique 11-character YouTube video ID." },
        },
        required: ["title", "description", "videoId"],
      },
    },
  },
  required: ["suggestions"],
};

const checkVideoAvailability = async (videos: VideoSuggestion[]): Promise<VideoSuggestion[]> => {
    const checks = videos.map(video => {
        // YouTube oEmbed endpoint is a good proxy for checking availability and embeddability.
        // It will fail for private, deleted, or embedding-disabled videos.
        const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${video.videoId}&format=json`;
        return fetch(url).then(res => ({
            ...video,
            available: res.ok,
        }));
    });

    try {
        const results = await Promise.all(checks);
        return results.filter(video => video.available);
    } catch (error) {
        console.error("Error checking video availability:", error);
        // Return original list if the check fails for some reason (e.g., network error)
        return videos;
    }
};


export const generateVideoSuggestions = async (query: string): Promise<VideoSuggestion[]> => {
  try {
    const prompt = `You are an expert curator of educational content. Based on the user's search query, suggest 8 high-quality, relevant, and engaging educational YouTube videos. For each video, provide its title, a brief description, and its YouTube video ID.

User Query: "${query}"

Return the response in a valid JSON format.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: videoSuggestionsSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const result: { suggestions: VideoSuggestion[] } = JSON.parse(jsonText);
    const suggestions = result.suggestions || [];
    
    // Filter out unavailable videos before returning
    const availableVideos = await checkVideoAvailability(suggestions);
    return availableVideos;

  } catch (error) {
    console.error("Error generating video suggestions from Gemini API:", error);
    throw new Error("Failed to generate video suggestions.");
  }
};


export const generateLearningContent = async (video: VideoSuggestion): Promise<LearningContent> => {
  try {
    const prompt = `You are an AI learning assistant and a frontend developer. Your task is to analyze the content of a YouTube video and generate a structured learning module from it. Based on the video with title "${video.title}" and ID "${video.videoId}", create a comprehensive learning package. This should include:
1. An accurate title for the video's content.
2. A detailed summary of the key concepts.
3. A list of the main topics covered.
4. A 3-question multiple-choice quiz to test understanding.
5. A simple, interactive "learning game". This game must be a self-contained React component written in TSX.

**Learning Game Component Requirements:**
- The component MUST be named \`InteractiveGame\`.
- It MUST be a single functional component. Do NOT include any imports (React and useState will be available globally).
- Use React hooks (like \`useState\`) for any interactivity.
- Use Tailwind CSS classes for all styling. Do not use inline styles or style tags.
- The component should be a fun, simple visualization or mini-game directly related to the video's topic. For example, for a video on gravity, it could be a simple component that lets the user drop an apple. For a video on CSS Flexbox, it could be a component with buttons that change the flex properties of a few colored boxes.
- Return the entire component's code as a single string in the \`componentCode\` field.

Example of a valid \`componentCode\` string for a video about colors:
\`"
const InteractiveGame = () => {
  const [color, setColor] = useState('bg-sky-500');
  const colors = ['bg-sky-500', 'bg-red-500', 'bg-emerald-500', 'bg-amber-500'];
  return (
    <div className='text-center p-4 border border-slate-700 rounded-lg'>
      <div className={\`w-24 h-24 rounded-lg mx-auto transition-colors \${color}\`}></div>
      <p className='mt-4 mb-2 text-slate-300'>Click a button to change the color!</p>
      <div className='flex justify-center gap-2'>
        {colors.map(c => <button key={c} onClick={() => setColor(c)} className={\`w-8 h-8 rounded-full \${c}\`}></button>)}
      </div>
    </div>
  );
};
"\`

Now, generate the complete learning module for the specified video in a valid JSON format.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: learningContentSchema,
        temperature: 0.4,
      },
    });

    const jsonText = response.text.trim();
    const learningContent: LearningContent = JSON.parse(jsonText);
    
    return learningContent;
    
  } catch (error) {
    console.error("Error generating learning content from Gemini API:", error);
    throw new Error("Failed to generate learning content. The AI may not have information on this video.");
  }
};