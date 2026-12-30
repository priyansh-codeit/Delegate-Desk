# Delegate Desk

A lightweight MUN preparation workspace inspired by the calm, structured feel of a diplomatic briefing room.

## Frontend

The first version is a static single-page app built with HTML, CSS, and vanilla JavaScript.

- `index.html` — dashboard and research views
- `styles.css` — responsive navy, ivory, and gold visual system
- `script.js` — view navigation, topic search feedback, saved position-paper notes, and checklist state

Open `index.html` directly in a browser for a local preview. There is no build step.

## Current experience

- Conference overview and preparation progress
- Topic research room
- Country briefing
- Committee details and checklist
- Position-paper outline saved in the browser
- Notes and source library view
- Responsive sidebar navigation for smaller screens

The current research and country information is sample UI content. Search results and AI-generated research are not connected yet. Keep API credentials in server-side Netlify Functions when those integrations are added; do not place secret keys in browser JavaScript.

## Deploy

Connect this repository to Netlify. For this static frontend, leave the build command empty and publish the repository root.
