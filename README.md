# Jody Adilla Pau | Software Engineer Portfolio

A personal portfolio website showcasing my background, education, technical skills, projects, and experience in software engineering and web development.

Built with **React, Vite, and Node.js**, featuring a responsive layout and a clean, modern light-theme design.

## Live Website

[View My Portfolio](https://jovisystem-jo.github.io/myportfolio/)

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

**Backend**
- Node.js
- Express.js

## Featured Projects

### 1. SALeMS Legalis
A Legislation Management System developed to support the digital management and publication of Sarawak legislation.

**Technologies:** Next.js, React, TypeScript, PHP, MySQL

### 2. RECLAIM – Smart Lost & Found
A smart lost-and-found platform designed to improve the process of reporting, searching for, and recovering lost items within a university environment.

### 3. AgroShare
A project focused on connecting users through an agricultural sharing platform.

### 4. Network Upgrade
A networking project involving network infrastructure planning and implementation.

*Project descriptions and visuals are provided for portfolio presentation. Any confidential company information, internal source code, or restricted project materials are excluded.*

## Features

- Responsive portfolio layout
- Personal introduction and professional background
- Education and experience timeline
- Technical skills showcase
- Featured project gallery
- Resume preview
- Contact section

## Run Locally

**Requirements**
- Node.js 18 or later
- npm

Clone the repository:

```bash
git clone https://github.com/jovisystem-jo/myportfolio.git
cd myportfolio
```

Install dependencies:

```bash
npm run install:all
```

Start the development servers:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

The Express backend runs on port `5000`, with the frontend development server proxying `/api` requests to it.

## Production Build

To generate the production frontend build:

```bash
npm run build
```

The generated static files are available in:

```text
client/dist
```

## Deployment

This portfolio is deployed using **GitHub Pages**.

The deployment workflow is automated through GitHub Actions. Whenever changes are pushed to the `main` branch, GitHub Actions builds the React application and deploys the generated files to GitHub Pages.

Live URL:

https://jovisystem-jo.github.io/myportfolio/

## Contact

Feel free to connect with me regarding software engineering opportunities, collaborations, or professional discussions.

**GitHub:** https://github.com/jovisystem-jo