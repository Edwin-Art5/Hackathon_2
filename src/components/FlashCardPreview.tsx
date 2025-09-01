import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Flashcard } from '../types';

interface FlashcardPreviewProps {
  card: Flashcard;
  className?: string;
}

export function FlashcardPreview({ card, className = '' }: FlashcardPreviewProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const difficultyColors = {
    easy: 'border-green-200 bg-green-50',
    medium: 'border-yellow-200 bg-yellow-50',
    hard: 'border-red-200 bg-red-50',
  };

  const difficultyBadgeColors = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800',
  };

  return (
    <div className={`relative w-full h-64 perspective-1000 ${className}`}>
      <div
        className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d cursor-pointer ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front */}
        <div className={`absolute inset-0 w-full h-full rounded-xl border-2 p-6 backface-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ${difficultyColors[card.difficulty]}`}>
          <div className="flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyBadgeColors[card.difficulty]}`}>
                {card.difficulty}
              </span>
              <RotateCcw className="h-4 w-4 text-slate-400" />
            </div>
            <div className="flex-1 flex items-center justify-center">
              <p className="text-lg font-medium text-slate-800 text-center leading-relaxed">
                {card.front}
              </p>
            </div>
            <div className="text-center text-sm text-slate-500 mt-4">
              Click to reveal answer
            </div>
          </div>
        </div>

        {/* Back */}
        <div className={`absolute inset-0 w-full h-full rounded-xl border-2 p-6 backface-hidden rotate-y-180 shadow-lg hover:shadow-xl transition-shadow duration-300 ${difficultyColors[card.difficulty]}`}>
          <div className="flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyBadgeColors[card.difficulty]}`}>
                Answer
              </span>
              <RotateCcw className="h-4 w-4 text-slate-400" />
            </div>
            <div className="flex-1 flex items-center justify-center">
              <p className="text-lg text-slate-800 text-center leading-relaxed">
                {card.back}
              </p>
            </div>
            <div className="text-center text-sm text-slate-500 mt-4">
              Click to go back
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}