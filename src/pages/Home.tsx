import React, { useState } from 'react';
import { Sparkles, FileText, Zap, Brain } from 'lucide-react';
import { generateFlashcards, saveFlashcards } from '../utils/api';
import { FlashcardPreview } from '../components/FlashCardPreview';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Flashcard } from '../types';

export function Home() {
  const [notes, setNotes] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCards, setGeneratedCards] = useState<Flashcard[]>([]);
  const [deckName, setDeckName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleGenerate = async () => {
    if (!notes.trim()) {
      setError('Please enter some notes to generate flashcards');
      return;
    }

    setIsGenerating(true);
    setError('');
    setSuccess('');

    try {
      const response = await generateFlashcards(notes);
      setGeneratedCards(response.flashcards || []);
      setSuccess('Flashcards generated successfully!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate flashcards');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!deckName.trim()) {
      setError('Please enter a deck name');
      return;
    }

    setIsSaving(true);
    setError('');

    try {
      await saveFlashcards(generatedCards, deckName);
      setSuccess('Deck saved successfully!');
      setDeckName('');
      setGeneratedCards([]);
      setNotes('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save deck');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          Transform Your Notes into
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> Smart Flashcards</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Paste your study notes and let AI create interactive flashcards that help you learn faster and retain more information.
        </p>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
            <div className="flex items-center space-x-3 mb-6">
              <FileText className="h-6 w-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-slate-800">Your Study Notes</h2>
            </div>
            
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Paste your study notes here... For example:

The mitochondria is the powerhouse of the cell. It produces ATP through cellular respiration. The process involves glycolysis, the citric acid cycle, and the electron transport chain..."
              className="w-full h-64 p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none text-slate-700 placeholder-slate-400 transition-all duration-200"
            />

            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !notes.trim()}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    <span>Generate Flashcards</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <Zap className="h-8 w-8 text-yellow-500 mb-3" />
              <h3 className="font-semibold text-slate-800 mb-2">AI-Powered</h3>
              <p className="text-sm text-slate-600">Advanced AI analyzes your notes and creates targeted questions</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <Brain className="h-8 w-8 text-purple-500 mb-3" />
              <h3 className="font-semibold text-slate-800 mb-2">Smart Learning</h3>
              <p className="text-sm text-slate-600">Adaptive difficulty levels to optimize your study sessions</p>
            </div>
          </div>
        </div>

        {/* Preview Section */}
        <div className="space-y-6">
          {isGenerating && (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
              <LoadingSpinner message="Creating your flashcards..." />
            </div>
          )}

          {generatedCards.length > 0 && (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
              <h3 className="text-2xl font-semibold text-slate-800 mb-6">Generated Flashcards</h3>
              
              <div className="space-y-6">
                {generatedCards.slice(0, 2).map((card, index) => (
                  <FlashcardPreview key={index} card={card} />
                ))}
                
                {generatedCards.length > 2 && (
                  <div className="text-center py-4">
                    <p className="text-slate-600">
                      +{generatedCards.length - 2} more cards generated
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 space-y-4">
                <input
                  type="text"
                  value={deckName}
                  onChange={(e) => setDeckName(e.target.value)}
                  placeholder="Enter deck name (e.g., Biology Chapter 3)"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                />
                <button
                  onClick={handleSave}
                  disabled={isSaving || !deckName.trim()}
                  className="w-full bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  {isSaving ? 'Saving...' : 'Save Deck'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Messages */}
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-100 border border-red-300 text-red-700 px-6 py-3 rounded-lg shadow-lg animate-fade-in">
          {error}
        </div>
      )}
      {success && (
        <div className="fixed bottom-4 right-4 bg-green-100 border border-green-300 text-green-700 px-6 py-3 rounded-lg shadow-lg animate-fade-in">
          {success}
        </div>
      )}
    </div>
  );
}