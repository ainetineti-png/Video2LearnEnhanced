import React from 'react';
import type { LearningGame as LearningGameType } from '../types';

interface DynamicGameProps {
  game: LearningGameType;
}

export const DynamicGame: React.FC<DynamicGameProps> = ({ game }) => {
  if (!game || !game.componentCode) {
    return null;
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-ba">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://cdn.tailwindcss.com"></script>
        <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
        <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
        <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
        <style>
          body {
            background-color: transparent;
            color: #cbd5e1; /* slate-300 */
            font-family: sans-serif;
            margin: 0;
            padding: 0;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }
        </style>
      </head>
      <body>
        <div id="game-root" class="w-full h-full p-2"></div>
        <script type="text/babel">
          try {
            const { useState, useEffect, useCallback } = React;
            
            // AI-generated component code is injected here
            ${game.componentCode}

            const container = document.getElementById('game-root');
            const root = ReactDOM.createRoot(container);
            root.render(<InteractiveGame />);
          } catch (error) {
            console.error('Error rendering dynamic component:', error);
            const container = document.getElementById('game-root');
            container.innerHTML = '<div class="text-red-400 text-center p-4">Error: Could not load interactive component.</div>';
          }
        </script>
      </body>
    </html>
  `;

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-sky-400">{game.title || 'Interactive Challenge'}</h3>
      <p className="text-slate-300 text-sm">{game.description}</p>
      <div className="mt-4 border border-slate-700 rounded-lg overflow-hidden bg-slate-800/50">
        <iframe
          srcDoc={htmlContent}
          title={game.title || 'Interactive Game'}
          sandbox="allow-scripts"
          className="w-full h-80 border-0"
          scrolling="no"
        />
      </div>
    </div>
  );
};
