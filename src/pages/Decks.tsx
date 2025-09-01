import React, { useState, useEffect } from 'react';
import { Library, Calendar, ChevronRight, Search } from 'lucide-react';
import { getFlashcards } from '../utils/api';
import { FlashcardPreview } from '../components/FlashCardPreview';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Deck } from '../types';

export function Decks() {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);

  useEffect(() => {
    loadDecks();
  }, []);

  const loadDecks = async () => {
    try {
      const response = await getFlashcards();
      setDecks(response.decks || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load decks');
    } finally {
      setLoading(false);
    }
  };

  const filteredDecks = decks.filter(deck =>
    deck.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    deck.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <LoadingSpinner message="Loading your decks..." />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Library className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-slate-800">Your Study Decks</h1>
        </div>
        <p className="text-lg text-slate-600">
          Review and study your saved flashcard collections
        </p>
      </div>

      {/* Search */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search decks..."
            className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
          />
        </div>
      </div>

      {selectedDeck ? (
        /* Deck View */
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSelectedDeck(null)}
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-2 transition-colors duration-200"
            >
              <ChevronRight className="h-4 w-4 rotate-180" />
              <span>Back to Decks</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">{selectedDeck.name}</h2>
            <p className="text-slate-600 mb-4">{selectedDeck.description}</p>
            <div className="flex items-center space-x-4 text-sm text-slate-500 mb-8">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Created {formatDate(selectedDeck.created_at)}</span>
              </div>
              <span>•</span>
              <span>{selectedDeck.cards.length} cards</span>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {selectedDeck.cards.map((card, index) => (
                <FlashcardPreview key={index} card={card} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Decks Grid */
        <div>
          {error && (
            <div className="bg-red-100 border border-red-300 text-red-700 px-6 py-4 rounded-lg mb-6">
              {error}
            </div>
          )}

          {filteredDecks.length === 0 ? (
            <div className="text-center py-16">
              <Library className="h-16 w-16 text-slate-300 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-slate-600 mb-2">No decks yet</h3>
              <p className="text-slate-500 mb-8">
                {searchTerm ? 'No decks match your search.' : 'Create your first flashcard deck from the Home page.'}
              </p>
              {!searchTerm && (
                <button
                  onClick={() => window.location.href = '/'}
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-200"
                >
                  Create First Deck
                </button>
              )}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDecks.map((deck) => (
                <div
                  key={deck.id}
                  onClick={() => setSelectedDeck(deck)}
                  className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-semibold text-slate-800 group-hover:text-blue-600 transition-colors duration-200">
                      {deck.name}
                    </h3>
                    <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600 transition-colors duration-200" />
                  </div>
                  
                  <p className="text-slate-600 mb-4 line-clamp-2">{deck.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <span>{deck.cards.length} cards</span>
                    <span>{formatDate(deck.updated_at)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}