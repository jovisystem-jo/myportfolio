# Software Engineer Portfolio — React + Node.js

A responsive, light-theme portfolio built with React (Vite) and a small Node.js/Express API.

## Requirements
- Node.js 18+ and npm

## Run locally

Open a terminal in this project folder:

```bash
npm install
npm run install:all
npm run dev
```

Then open the Vite URL shown in the terminal (normally http://localhost:5173).
The React development server proxies `/api` requests to the Express server at port 5000.

If you prefer separate terminals:
1. `cd server && npm install && npm run dev`
2. `cd client && npm install && npm run dev`

## Contact form
The Express API validates the contact form and logs submissions to the server terminal. It does **not** send email or persist messages. For production, connect a trusted email provider or database, add rate limiting and spam protection, and configure CORS for your deployed frontend domain.

## Personalise before publishing
In `client/src/App.jsx`, replace:
- `Your Name` and `YN` with your preferred name and initials.
- `your.email@example.com` with your professional email.
- GitHub and LinkedIn placeholder URLs with your actual profile URLs.
- Internship dates and education status with your official details.

The project summaries reflect the internship contributions you described. Confirm what SAINS permits you to disclose; do not publish confidential screenshots, source code, data, or internal system details. The project visuals are CSS illustrations, not production screenshots.

## Production build
Run `npm run build`. The static frontend output is generated in `client/dist`. Deploy the frontend and Express API to hosting that supports Node.js, and configure the API URL/proxy appropriately for production.
