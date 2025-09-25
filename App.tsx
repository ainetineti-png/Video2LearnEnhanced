import React, { useState, useCallback } from 'react';
import { generateVideoSuggestions } from './services/geminiService';
import type { VideoSuggestion } from './types';
import { SearchBar } from './components/SearchBar';
import { LoadingSpinner } from './components/LoadingSpinner';
import { BrainCircuitIcon } from './components/icons/BrainCircuitIcon';
import { VideoCard } from './components/VideoCard';
import { LearningModal } from './components/LearningModal';


const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [videoSuggestions, setVideoSuggestions] = useState<VideoSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedVideo, setSelectedVideo] = useState<VideoSuggestion | null>(null);

  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim()) {
      setError('Please enter a topic to search for.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setVideoSuggestions([]);

    try {
      const suggestions = await generateVideoSuggestions(searchQuery);
      setVideoSuggestions(suggestions);
      if (suggestions.length === 0) {
        setError("No video suggestions found for this topic. Try a different search term.");
      }
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Sorry, something went wrong. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery]);
  
  const handleStartLearning = (video: VideoSuggestion) => {
    setSelectedVideo(video);
  };
  
  const handleCloseModal = () => {
    setSelectedVideo(null);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center py-10">
          <LoadingSpinner />
          <p className="mt-4 text-slate-400">AI is finding the best educational videos for you...</p>
        </div>
      );
    }
    
    if (error && videoSuggestions.length === 0) {
      return (
        <div className="text-center py-10 text-red-400 bg-red-900/20 rounded-lg p-6">
          <p className="font-semibold">An Error Occurred</p>
          <p>{error}</p>
        </div>
      );
    }

    if (videoSuggestions.length > 0) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {videoSuggestions.map((video) => (
            <VideoCard 
              key={video.videoId}
              video={video}
              onStartLearning={handleStartLearning} 
            />
          ))}
        </div>
      );
    }

    return (
        <div className="text-center py-20 bg-slate-800/50 rounded-lg border border-slate-700">
            <h2 className="text-2xl font-bold text-slate-300">Unlock Knowledge from Any Video</h2>
            <p className="mt-2 text-slate-400">Enter a topic above to discover videos and start your AI-powered learning journey.</p>
        </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <BrainCircuitIcon className="w-12 h-12 text-sky-400" />
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 to-cyan-300 text-transparent bg-clip-text">
              EduTube AI Learning Hub
            </h1>
          </div>
          <p className="text-lg text-slate-400">
            Discover videos and transform them into interactive lessons with AI.
          </p>
        </header>

        <main>
          <div className="mb-8">
            <SearchBar
              query={searchQuery}
              setQuery={setSearchQuery}
              onSubmit={handleSearch}
              isLoading={isLoading}
              placeholder="Enter a topic, e.g., 'Quantum Physics' or 'Ancient Rome'..."
              buttonText="Search"
            />
          </div>
          
          <div className="transition-opacity duration-500">
            {renderContent()}
          </div>
        </main>
        
        {selectedVideo && (
          <LearningModal video={selectedVideo} onClose={handleCloseModal} />
        )}

        <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>Powered by Google Gemini. AI-generated content may not always be accurate.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;