import React from 'react';
import type { LearningContent } from '../types';
import { Quiz } from './Quiz';
import { PlayIcon } from './icons/PlayIcon';
import { DynamicGame } from './DynamicGame';

interface LearningDashboardProps {
  content: LearningContent;
  videoId: string;
}

export const LearningDashboard: React.FC<LearningDashboardProps> = ({ content, videoId }) => {
  return (
    <div className="space-y-8 animate-fade-in max-h-[calc(80vh-100px)] overflow-y-auto pr-2">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Main Content: Video + Summary */}
        <div className="lg:col-span-3 space-y-6">
          <div>
            <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden border-2 border-slate-700 shadow-lg">
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full bg-black"
              ></iframe>
            </div>
            <div className="mt-4">
               <a
                href={`https://www.youtube.com/watch?v=${videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-600 text-white font-semibold rounded-md hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-slate-500 transition-colors duration-300"
              >
                <PlayIcon className="w-5 h-5" />
                <span>Watch on YouTube</span>
              </a>
              <p className="text-xs text-slate-500 mt-2 text-center">
                If the video is unavailable, it may have embedding restrictions.
              </p>
            </div>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
            <h3 className="text-2xl font-bold mb-3 text-sky-400">Summary</h3>
            <p className="text-slate-300 leading-relaxed">{content.summary}</p>
          </div>
        </div>
        
        {/* Sidebar: Key Topics + Quiz + Game */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
            <h3 className="text-2xl font-bold mb-4 text-sky-400">Key Topics</h3>
            <ul className="space-y-3">
              {content.keyTopics.map((topic, index) => (
                <li key={index} className="flex items-start">
                   <svg className="w-5 h-5 mr-3 mt-1 text-sky-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-slate-300">{topic}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
             <h3 className="text-2xl font-bold mb-4 text-sky-400">Test Your Knowledge</h3>
             <Quiz questions={content.quiz} />
          </div>

           {content.learningGame && content.learningGame.componentCode && (
            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
              <DynamicGame game={content.learningGame} />
            </div>
          )}
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }

        .aspect-w-16 {
          position: relative;
          padding-bottom: 56.25%;
        }
        .aspect-h-9 iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
      `}</style>
    </div>
  );
};