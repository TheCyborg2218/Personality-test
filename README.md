# The Unlicensed Personality Audit

A cheeky 20-question quiz that sends voluntary answers to Google's Gemini API and returns a weirdly specific entertainment-only personality report.

## Requirements
- Node.js 20+
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

## Run locally
1. Clone this repository.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Put your key in `GEMINI_API_KEY` inside `.env`.
5. Run `npm start`.
6. Open http://localhost:3000.

## Project files
- `public/index.html` — page structure.
- `public/style.css` — responsive styling.
- `public/app.js` — 20 questions, form handling and report display.
- `server.js` — Express server and Gemini API call.
- `.env.example` — environment variable template.

## Deployment
GitHub Pages can host static files, but it cannot run this Node.js backend. Deploy the full project to a Node-capable host and set `GEMINI_API_KEY` as a server-side environment secret. Never put the API key in browser JavaScript or commit your real `.env` file.

## Deploy your own copy

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

This repository includes a Render Blueprint in `render.yaml`. Choose **New + → Blueprint**, connect this repository, and provide `GEMINI_API_KEY` as a secret environment variable when prompted. Keep the key private; never add it to frontend files or commit it to GitHub.

The free Render web service may sleep after 15 minutes without traffic, so the first visit after a quiet period can take about a minute to load. Free services are intended for hobby/testing use and have usage limits.

## Privacy
Search-history sharing is optional. Participants should paste only a few queries they are comfortable sharing. Do not submit passwords, private messages, identifying details, medical details or other sensitive information. Answers are sent to the app's backend and then to Google Gemini; the app does not save quiz responses in a database. Check Google's current Gemini API data-use terms before making the quiz public.

This is entertainment, not a validated psychological assessment or diagnosis. The report prompt avoids drawing conclusions about sensitive personal traits or health.
