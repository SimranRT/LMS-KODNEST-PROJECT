# LMS Project

This project runs a React frontend and Express backend from a single dev server.

## Local run

Prerequisites:
- Node.js 20+
- A MySQL database, or an Aiven for MySQL service

Steps:
1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env`
3. Fill in the database and JWT values in `.env`
4. Start the app:
   `npm run dev`
5. Open:
   `http://localhost:3000`

## AI Features

- `Summarize AI` on the lesson page uses Hugging Face to summarize the lesson description
- `AI Lesson Chat` on the lesson page answers questions using the current lesson context

To enable these features, set:
- `HUGGINGFACE_API_KEY`
- Optional: `HUGGINGFACE_CHAT_MODEL`

## Connect to Aiven MySQL

Use either of these approaches in `.env`:

Option 1:
- Set `DATABASE_URL` to the full MySQL connection string from Aiven

Option 2:
- Set `DB_HOST`
- Set `DB_PORT`
- Set `DB_USER`
- Set `DB_PASSWORD`
- Set `DB_NAME`

Recommended Aiven settings:
- Keep `DB_SSL="true"`
- If Aiven provides a CA certificate file, set `DB_SSL_CA_PATH` to that local file path
- Set `CORS_ORIGIN="http://localhost:3000"` for local development
- Leave `COOKIE_DOMAIN=""` for local development

On startup, the backend creates the required tables automatically if they do not already exist.

## Deploy

This project currently runs best as a single full-stack Node service, so Render is the simplest deployment target.

If you want:
- easiest deployment: use Render
- split frontend/backend hosting later: refactor the frontend into a separate static build for Vercel and keep the API on Render
