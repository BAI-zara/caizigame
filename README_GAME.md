# GuessMind AI - Local Server Embedding Word Game

A Next.js word guessing game where the browser keeps the UI state and calls the local `/api/game` route for semantic scoring. The game does not call OpenAI, Claude, or any external AI API.

## Features

- **Server-side local embeddings**: `/api/game` uses `@xenova/transformers` with `Xenova/all-MiniLM-L6-v2`, with a local fallback if model assets are unavailable.
- **No browser model loading**: `app/page.tsx` does not import Transformers.js.
- **Semantic scoring**: Guess scores are cosine similarity percentages with 4 decimal places.
- **Attempt system**: Each round starts with 20 attempts.
- **Simulated ads**: Watch Ad adds 5 attempts; Reveal Answer shows the hidden word after a simulated ad.
- **Score history**: Every guess is saved and sorted from highest score to lowest.
- **Win condition**: Any guess scoring 90% or higher wins the round.

## How the Game Works

1. The server keeps a secret word and its embedding.
2. The frontend sends each guess to `/api/game`.
3. The route generates or reuses cached local embeddings.
4. Cosine similarity compares guess and secret vectors.
5. The route returns a 0-100 score with 4 decimals.
6. The frontend updates attempts, history, best score, and victory state.

## Project Structure

```txt
app/
  page.tsx              # UI, attempts, history, and /api/game calls
  api/
    game/route.ts       # Local semantic scoring route
    contact/route.ts    # Contact form email route
lib/
  embedding.ts          # Server-side Transformers.js pipeline helpers
  sharp-stub.ts         # Text-only build stub for Transformers.js image dependency
```

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Notes

- The game no longer requires `OPENAI_API_KEY`.
- `openai` and `@anthropic-ai/sdk` are not dependencies.
- The first server-side embedding run may download/cache the MiniLM model assets used by Transformers.js; if that is unavailable, the route falls back locally instead of failing the game.
