# Khelseva

Khelseva is a static HTML/CSS frontend served by an Express backend with MongoDB persistence.

## Project layout

- `frontend/pages/` contains the HTML pages.
- `frontend/css/` contains page stylesheets.
- `frontend/js/` contains browser-side JavaScript.
- `public/images/` contains frontend images and icons.
- `backend/server.js` starts the API and serves the frontend.
- `backend/routes/`, `backend/controllers/`, and `backend/models/` contain the API layers.
- `.env` contains local configuration and must never be committed.

## Run locally

1. Install Node.js.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` to your MongoDB connection string.
3. Install dependencies:

   ```sh
   npm install
   ```

4. Start the server:

   ```sh
   npm start
   ```

5. Open <http://localhost:3000>.

The server waits for MongoDB to connect before it starts listening. The frontend build can be checked with `npm run build`.

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/coaches/mine`
- `PATCH /api/users/me`
- `GET /api/leaderboard`
