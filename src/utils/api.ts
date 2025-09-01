const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
    this.name = 'ApiError';
  }
}

async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(
      errorData.message || `HTTP error! status: ${response.status}`,
      response.status
    );
  }

  return response.json();
}

export async function generateFlashcards(notes: string, options: {
  topic?: string;
  difficulty?: string;
  count?: number;
} = {}) {
  return apiRequest('/generate_flashcards', {
    method: 'POST',
    body: JSON.stringify({
      notes,
      ...options,
    }),
  });
}

export async function getFlashcards() {
  return apiRequest('/flashcards');
}

export async function saveFlashcards(cards: any[], deckName: string) {
  return apiRequest('/flashcards', {
    method: 'POST',
    body: JSON.stringify({
      deck_name: deckName,
      cards,
    }),
  });
}