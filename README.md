# Car Shortlist App
# Car Shortlist App — CarDekho Assignment Write-Up
An intelligent car research platform designed to help confused car buyers confidently shortlist cars by matching their requirements to an ideal candidate.
This repository contains the implementation of the Car Shortlist App built for the CarDekho Group take-home assignment.
## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Auth:** Custom JWT + LocalStorage pattern
- **Recommendation Engine:** Scored match algorithm based on Budget Fit, Safety Rating, Mileage, User Rating, and Feature Match.
---
## Getting Started
## 1. What did you build and why?
### Prerequisites
- Node.js (v18+)
- MongoDB running locally (or Atlas connection string)
### What is it?
We built an intelligent **Car Shortlist App** designed to guide confused car buyers from a state of overwhelm to a confident buying decision. 
### Installation & Setup
Instead of forcing users to navigate technical spec sheets and compare numbers manually, the platform computes a personalized **Match Score (0-100%)** for each vehicle based on how well it fits their specific constraints (budget, fuel types, body segments, seating, and features).
1. Clone the repository and install all dependencies:
   ```bash
   npm run install-all
   ```
   *This installs root dependencies (`concurrently`), server dependencies, and client dependencies.*
### Why was it built this way?
- **Match Score Badges:** Immediate visual feedback using HSL tailored colors (Green for excellent fit, Amber for decent, Red for poor).
- **Debounced Server-side Scoring Engine:** Recalculates recommendation fit percentages dynamically in response to filter changes.
- **Interactive Compare Drawer:** Supports side-by-side spec sheets for up to 3 cars, highlighting the cheapest model, safest rating, and most efficient mileage.
- **Slide-out Saved Shortlist:** Persistent, user-specific shortlist syncing directly to MongoDB.
- **Cognitive Load Reduction:** Server-side pagination limiting results to 5 cars per page, preventing choice fatigue.
2. Configure environment variables in the root `.env` file (already initialized with defaults).
### What was deliberately cut?
- **Email Verification & Password Reset:** Omitted to prioritize shipping the core scoring engine and UI in the 2-3 hour window.
- **Third-Party OAuth (Google/GitHub):** A standard JWT pattern with local storage persistence is sufficient for the demo.
- **Admin Dashboard & Image Uploads:** Replaced with a command-line seeding script (`npm run seed`) and color-themed brand gradient placeholders to eliminate asset hosting overhead.
- **Pagination on secondary panels:** Kept only the recommendation grid paginated.
3. Seed the database with the pre-configured car list (25 cars):
   ```bash
   npm run seed
   ```
---
4. Run the development environment:
   ```bash
   npm run dev
   ```
   *This will concurrently spin up the React frontend (port 5173) and the Express backend (port 5000).*
## 2. What is your tech stack and why did you pick it?
5. Access the application at `http://localhost:5173`.
- **Frontend: React + Vite + Tailwind CSS**
  - **Vite** was chosen for near-instant hot module reloading (HMR) and optimized build times.
  - **Tailwind CSS** allowed us to build custom glassmorphic panels and badge styles quickly without writing bloated CSS files.
  - **Zustand** was selected for global authentication state management. It provides a lightweight store with minimal boilerplate compared to Redux and avoids the re-render overhead of React Context.
- **Backend: Node.js + Express**
  - Lightweight, asynchronous, and highly compatible with standard JSON-based REST APIs.
- **Database: MongoDB + Mongoose**
  - MongoDB's document structure matches our flexible car specifications (`specs`) maps perfectly, allowing us to query and index specifications without rigid relational schemas.
---
## 3. What did you delegate to AI tools vs. do manually?
### Delegated to AI
- Scaffolding basic boilerplate configurations (Vite setups, PostCSS, CORS, Express middleware bindings).
- Generating the seed dataset representing 26 realistic Indian car models with detailed specifications (dimensions, engine sizes, power, sunroof, and touchscreen status).
- Structuring mathematical normalization formulas in the scoring engine.
### Done Manually
- **Database Mapping Resolution:** Enforcing collection-level naming overrides in Mongoose (`mongoose.model('User', userSchema, 'user')`) to target the exact singular `user` collection structure inside the Compass `carDekho` database.
- **Route Guarding & Router Design:** Building the lightweight state-based React page router to protect routes and handle auth redirects.
- **Process Troubleshooting:** Identifying and terminating orphaned Node development processes on Windows ports (`5000` and `5173`) using PowerShell commands to resolve `EADDRINUSE` errors.
- **API Production Integration:** Rewriting Axios client parameters to dynamically detect production environments (`import.meta.env.PROD`) and request the deployed Render API (`https://cardekho-backend-jkgz.onrender.com`), while defaulting to localhost proxies in development.
### Where the tools helped most
- **Mock Data Generation:** Drafting 26 cars with consistent fuel types, pricing, and specs would have taken an hour of manual data entry. The AI did it in seconds.
- **Tailwind Design Ideas:** Generating clean HSL-themed borders and gradients for brand block headers.
### Where the tools got in the way
- **MongoDB Collection Pluralization:** The AI repeatedly assumed standard plural collections (`users`, `cars`), requiring manual refactoring to match the exact collection structures.
- **Monorepo Script Execution:** The AI attempted to launch servers via `concurrently` before root-level packages were initialized on Windows, causing shell crashes.
---
## 4. If you had another 4 hours, what would you add?
1. **Interactive Questionnaire (Quiz Mode):** Replace filters with a step-by-step wizard (e.g., *"How many people do you travel with?"* -> set seats; *"Do you commute in city traffic?"* -> set transmission to Automatic; *"Do you care about the planet?"* -> boost Electric weight).
2. **User-Adjustable Weights:** Allow users to slide the scoring weights themselves (e.g., increase safety weight to 50% and decrease mileage weight).
3. **AI-Powered Review Summarizer:** Use an LLM on the backend to aggregate customer reviews for a selected car and display a bulleted list of pros and cons.
4. **Toast/Notification Polish:** Replace standard browser alerts with custom React toasts for limit warnings.
