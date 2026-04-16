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

### 1. Database (MongoDB Atlas)

1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free M0 cluster
3. Create a database user and whitelist `0.0.0.0/0` for access
4. Get your connection string: `mongodb+srv://user:pass@cluster.mongodb.net/ai-study-helper`

### 2. Backend (Render)

1. Push your code to GitHub
2. Go to [render.com](https://render.com) and connect your GitHub repo
3. Click **New > Blueprint** and select this repo (uses `render.yaml`)
4. Or manually create a **Web Service**:
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
5. Add environment variables:
   ```
   NODE_ENV=production
   JWT_SECRET=<generate-a-secure-secret>
   GEMINI_API_KEY=<your-gemini-api-key>
   MONGO_URI=<your-mongodb-atlas-uri>
   FRONTEND_URL=https://your-app.vercel.app
   ```
6. Deploy and note your backend URL (e.g., `https://ai-study-helper-api.onrender.com`)

### 3. Frontend (Vercel)

1. Go to [vercel.com](https://vercel.com) and import your GitHub repo
2. Set root directory: `frontend`
3. Add environment variable:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api
   ```
4. Deploy

### 4. Update CORS

After deploying the frontend, update the backend's `FRONTEND_URL` environment variable on Render to match your Vercel URL.

**Important:** Never commit secrets to source code. Always use environment variables in your deployment platform.
