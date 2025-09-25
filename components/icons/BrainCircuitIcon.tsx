import React from 'react';

export const BrainCircuitIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M12 2a3 3 0 0 0-3 3v1c0 .55.45 1 1 1h4c.55 0 1-.45 1-1V5a3 3 0 0 0-3-3Z" />
    <path d="M12 22a3 3 0 0 0 3-3v-1c0-.55-.45-1-1-1h-4c-.55 0-1 .45-1 1v1a3 3 0 0 0 3 3Z" />
    <path d="M12 12a3 3 0 0 0-3-3H8c-.55 0-1-.45-1-1V7a3 3 0 0 0-3-3" />
    <path d="M12 12a3 3 0 0 0 3-3h1c.55 0 1-.45 1-1V7a3 3 0 0 1 3-3" />
    <path d="M12 12a3 3 0 0 1 3 3h1c.55 0 1 .45 1 1v1a3 3 0 0 1 3 3" />
    <path d="M12 12a3 3 0 0 1-3 3H8c-.55 0-1 .45-1 1v1a3 3 0 0 0 3 3" />
  </svg>
);