import React from 'react';

export const NeuralGridBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-black" aria-hidden="true">
      {/* 12-column hairline grid at 6% opacity */}
      <div className="absolute inset-0 maksab-hairline-grid" />
      {/* Subtle 3% animated film grain */}
      <div className="absolute -inset-4 maksab-film-grain" />
    </div>
  );
};
