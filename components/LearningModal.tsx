import React, { useState, useEffect, useCallback } from 'react';
import { generateLearningContent } from '../services/geminiService';
import type { VideoSuggestion, LearningContent } from '../types';
import { LearningDashboard } from './LearningDashboard';
import { LoadingSpinner } from './LoadingSpinner';
import { CloseIcon } from './icons/CloseIcon';

interface LearningModalProps {
  video: VideoSuggestion;
  onClose: () => void;
}

export const LearningModal: React.FC<LearningModalProps> = ({ video, onClose }) => {
  const [learningContent, setLearningContent] = useState<LearningContent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLearningContent = useCallback(async () => {
    if (!video) return;
    setIsLoading(true);
    setError(null);
    try {
      const content = await generateLearningContent(video);
      setLearningContent(content);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [video]);

  useEffect(() => {
    fetchLearningContent();
  }, [fetchLearningContent]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center py-20">
          <LoadingSpinner />
          <p className="mt-4 text-slate-400">AI is analyzing the video and creating your learning module...</p>
        </div>
      );
    }
    
    if (error) {
      return (
        <div className="text-center py-20 text-red-400 bg-red-900/20 rounded-lg p-6">
          <p className="font-semibold">Failed to Generate Learning Module</p>
          <p>{error}</p>
        </div>
      );
    }
    
    if (learningContent) {
      return <LearningDashboard content={learningContent} videoId={video.videoId} />;
    }
    
    return null;
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50 animate-fade-in" 
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-slate-900 border border-slate-700 rounded-lg shadow-2xl p-6 w-full max-w-7xl h-[90vh] flex flex-col transform animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex justify-between items-start mb-4 pb-4 border-b border-slate-700 flex-shrink-0">
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 text-transparent bg-clip-text">
              {learningContent?.title || 'Learning Module'}
            </h2>
            <p className="text-slate-400 text-sm ">{video.title}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors" aria-label="Close modal">
            <CloseIcon className="w-8 h-8" />
          </button>
        </header>
        <div className="flex-grow overflow-hidden">
          {renderContent()}
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        
        @keyframes slide-up {
            from { transform: translateY(20px) scale(0.98); opacity: 0; }
            to { transform: translateY(0) scale(1); opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
};
