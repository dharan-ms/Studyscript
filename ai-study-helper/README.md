# AI Study Helper

Production-ready full-stack app to upload study material, extract text, generate AI study outputs, and chat with notes.

## Stack

- Frontend: Next.js App Router, React, Tailwind CSS, Axios, Framer Motion
- Backend: Node.js, Express.js
- Database: MongoDB + Mongoose
- AI: Google Gemini (`@google/generative-ai`, model `gemini-1.5-flash`)
- File handling: Multer, `pdf-parse`, `tesseract.js`

## Project Structure

```bash
ai-study-helper/
  frontend/
  backend/
  db/
```

## Environment Variables

Create `backend/.env`:

```env
JWT_SECRET=your_jwt_secret_here
GEMINI_API_KEY=your_gemini_api_key_here
MONGO_URI=your_mongodb_connection_string_here
PORT=5001
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5001/api
```

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

Runs on `http://localhost:5001` (or next free port)

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:3000`

## API Endpoints

### Auth

- `POST /api/auth/signup`
- `POST /api/auth/login`

### Documents

- `POST /api/upload` (multipart: `file`)
- `POST /api/process` (`{ documentId }`)
- `GET /api/documents`
- `GET /api/documents/:id`

### Chat

- `POST /api/chat` (`{ documentId, message }`)

## App Flow

1. Signup/Login
2. Upload PDF/image/text
3. Text extraction
4. AI generation (summary, key points, quiz, flashcards)
5. Save and revisit in history
6. Chat with notes

## Deployment

- Frontend: Vercel
- Backend: Render or Railway
- Database: MongoDB Atlas

Set environment variables in your deployment platform dashboard, never in source code.
