# Delegate Desk

A lightweight Model United Nations preparation workspace with a diplomatic briefing-room visual direction.

## Architecture

Delegate Desk follows the reference project's lightweight architecture:

- Static single-page frontend: `index.html`, `styles.css`, and `script.js`
- Netlify deploy configuration: `netlify.toml`
- Server-side functions: `netlify/functions/` for API calls, keeping provider keys out of browser code
- Browser storage: `localStorage` for the position-paper outline and checklist state

The Gemini function is available at `/.netlify/functions/gemini`. It accepts a JSON POST body with a `prompt` string and requires `GEMINI_API_KEY` and `GEMINI_MODEL` in Netlify environment variables. The UI does not call this function yet; current research and country briefing content is sample data.

## Frontend views

- Conference overview and preparation progress
- Topic research room
- Country briefing
- Committee details and checklist
- Position-paper outline
- Notes and source library

## Local preview

Open `index.html` in a browser. The static frontend has no build step. Netlify Functions require the Netlify CLI or a Netlify deployment to run locally.

## Deploy

Connect this repository to Netlify. The included `netlify.toml` sets the publish directory to the repository root and the functions directory to `netlify/functions`. Add `GEMINI_API_KEY` and `GEMINI_MODEL` under Netlify environment variables before using the Gemini endpoint.

Never put API keys in `script.js` or other public frontend files.
