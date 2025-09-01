import React, { useState } from 'react';
import { Play, ArrowRight, CheckCircle } from 'lucide-react';
import { FlashcardPreview } from '../components/FlashCardPreview';
import { Flashcard } from '../types';

const demoCards: Flashcard[] = [
  {
    id: '1',
    front: 'What is the powerhouse of the cell?',
    back: 'The mitochondria - it produces ATP through cellular respiration',
    difficulty: 'easy',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    front: 'What are the three main stages of cellular respiration?',
    back: 'Glycolysis, Citric Acid Cycle (Krebs Cycle), and Electron Transport Chain',
    difficulty: 'medium',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    front: 'Where does glycolysis occur in the cell?',
    back: 'In the cytoplasm - it breaks down glucose into pyruvate',
    difficulty: 'hard',
    created_at: new Date().toISOString(),
  },
];

const demoSteps = [
  {
    title: 'Paste Your Notes',
    description: 'Copy and paste your study materials, lecture notes, or textbook content',
    icon: '📝',
  },
  {
    title: 'AI Analysis',
    description: 'Our AI analyzes your content and identifies key concepts and relationships',
    icon: '🧠',
  },
  {
    title: 'Generate Cards',
    description: 'Smart flashcards are created with varying difficulty levels',
    icon: '✨',
  },
  {
    title: 'Study & Review',
    description: 'Practice with interactive flashcards and track your progress',
    icon: '🎯',
  },
];

export function Demo() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showCards, setShowCards] = useState(false);

  const nextStep = () => {
    if (currentStep < demoSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowCards(true);
    }
  };

  const resetDemo = () => {
    setCurrentStep(0);
    setShowCards(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Play className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-slate-800">Interactive Demo</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          See how AI Study Buddy transforms your notes into effective learning tools
        </p>
      </div>

      {!showCards ? (
        /* Demo Steps */
        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              {demoSteps.map((_, index) => (
                <div
                  key={index}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                    index <= currentStep
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {index < currentStep ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    index + 1
                  )}
                </div>
              ))}
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / demoSteps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Current Step */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center">
            <div className="text-6xl mb-6">{demoSteps[currentStep].icon}</div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              {demoSteps[currentStep].title}
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              {demoSteps[currentStep].description}
            </p>

            {currentStep === 0 && (
              <div className="bg-slate-50 rounded-xl p-6 mb-8">
                <div className="text-left text-slate-700">
                  <p className="font-medium mb-2">Sample Biology Notes:</p>
                  <p className="text-sm leading-relaxed">
                    "The mitochondria is the powerhouse of the cell. It produces ATP through cellular respiration. 
                    The process involves three main stages: glycolysis, the citric acid cycle, and the electron transport chain. 
                    Glycolysis occurs in the cytoplasm and breaks down glucose into pyruvate..."
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={nextStep}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 flex items-center space-x-2 mx-auto shadow-lg hover:shadow-xl"
            >
              <span>{currentStep === demoSteps.length - 1 ? 'View Generated Cards' : 'Next Step'}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      ) : (
        /* Generated Cards */
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Demo Flashcards Generated</h2>
            <p className="text-slate-600">Here's what AI Study Buddy created from the sample biology notes</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {demoCards.map((card, index) => (
              <FlashcardPreview key={index} card={card} />
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={resetDemo}
              className="bg-slate-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-slate-700 transition-colors duration-200 mr-4"
            >
              Restart Demo
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-200"
            >
              Try It Yourself
            </button>
          </div>
        </div>
      )}
    </div>
  );
}