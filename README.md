# AI Study Buddy

Transform your study notes into interactive flashcards using AI. A modern web application that helps students create effective learning tools from their course materials.

## Features

- **AI-Powered Generation**: Convert any study notes into targeted flashcards
- **Interactive Flashcards**: Flip cards with smooth animations and difficulty levels
- **Deck Management**: Save, organize, and review your flashcard collections
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Demo Mode**: Try the app with sample content before using your own notes

## Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, React Router
- **Backend**: Flask, SQLite, Hugging Face API integration
- **Deployment**: Docker, Docker Compose

## Quick Start

### Prerequisites

- Docker and Docker Compose installed
- Hugging Face API token (optional, fallback generation available)

### Running with Docker (Recommended)

1. **Clone and setup**:
   ```bash
   git clone <repository-url>
   cd ai-study-buddy
   ```

2. **Configure environment**:
   ```bash
   cp .env.example .env
   # Edit .env and add your Hugging Face API token
   ```

3. **Start the application**:
   ```bash
   docker-compose up --build
   ```

4. **Open your browser**:
   - Navigate to `http://localhost:5000`
   - The app will be running with both frontend and backend

### Development Setup (Local)

#### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment**:
   ```bash
   cp .env.example .env
   # Edit .env file with your settings
   ```

5. **Run Flask development server**:
   ```bash
   python app.py
   ```

#### Frontend Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment**:
   ```bash
   cp .env.example .env
   # Ensure VITE_API_URL points to your Flask backend
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

## Environment Variables

### Backend (.env)
- `HF_API_TOKEN`: Your Hugging Face API token for AI generation
- `DATABASE_URL`: Path to SQLite database file
- `FLASK_ENV`: Environment mode (development/production)

### Frontend (.env)
- `VITE_API_URL`: Backend API URL (e.g., http://localhost:5000)

## API Endpoints

### POST /generate_flashcards
Generate flashcards from study notes.

**Request Body**:
```json
{
  "notes": "Your study notes text",
  "topic": "Optional topic name",
  "difficulty": "easy|medium|hard",
  "count": 5
}
```

**Response**:
```json
{
  "success": true,
  "flashcards": [
    {
      "id": "uuid",
      "front": "Question text",
      "back": "Answer text",
      "difficulty": "medium",
      "created_at": "2025-01-08T..."
    }
  ],
  "count": 5
}
```

### GET /flashcards
Retrieve all saved flashcard decks.

**Response**:
```json
{
  "success": true,
  "decks": [
    {
      "id": "uuid",
      "name": "Biology Chapter 3",
      "description": "Generated from notes - 5 cards",
      "created_at": "2025-01-08T...",
      "updated_at": "2025-01-08T...",
      "cards": [...]
    }
  ]
}
```

### POST /flashcards
Save a new deck of flashcards.

**Request Body**:
```json
{
  "deck_name": "My Study Deck",
  "cards": [
    {
      "front": "Question",
      "back": "Answer",
      "difficulty": "medium"
    }
  ]
}
```

## Project Structure

```
ai-study-buddy/
├── src/                    # React frontend
│   ├── components/         # Reusable UI components
│   ├── pages/             # Route pages
│   ├── types/             # TypeScript types
│   └── utils/             # API utilities
├── backend/               # Flask backend
│   ├── app.py            # Main Flask application
│   └── requirements.txt   # Python dependencies
├── Dockerfile            # Multi-stage Docker build
├── docker-compose.yml    # Docker Compose configuration
└── README.md            # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For issues and questions, please open a GitHub issue or contact the development team.