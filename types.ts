export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface LearningGame {
  title: string;
  description: string;
  componentCode: string;
}

export interface LearningContent {
  title: string;
  summary: string;
  keyTopics: string[];
  quiz: QuizQuestion[];
  learningGame: LearningGame;
}

export interface VideoSuggestion {
  title: string;
  description: string;
  videoId: string;
}