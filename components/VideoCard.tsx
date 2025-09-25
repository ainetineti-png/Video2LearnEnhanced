import React from 'react';
import type { VideoSuggestion } from '../types';
import { PlayIcon } from './icons/PlayIcon';

interface VideoCardProps {
  video: VideoSuggestion;
  onStartLearning: (video: VideoSuggestion) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onStartLearning }) => {
  const { title, description, videoId } = video;
  const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-700 flex flex-col transform hover:-translate-y-1 transition-transform duration-300 ease-in-out group">
      <div className="relative">
        <img src={thumbnailUrl} alt={`Thumbnail for ${title}`} className="w-full h-48 object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-0 transition-all duration-300"></div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-100 mb-2 leading-tight">{title}</h3>
        <p className="text-slate-400 text-sm flex-grow mb-4 line-clamp-3">{description}</p>
        <div className="mt-auto flex flex-col sm:flex-row gap-2">
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-600 text-white font-semibold rounded-md hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-slate-500 transition-colors duration-300"
          >
            <PlayIcon className="w-5 h-5" />
            Watch Now
          </a>
          <button
            onClick={() => onStartLearning(video)}
            className="w-full px-4 py-2 bg-sky-600 text-white font-semibold rounded-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 transition-colors duration-300"
          >
            Start Learning
          </button>
        </div>
      </div>
       <style>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;  
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};