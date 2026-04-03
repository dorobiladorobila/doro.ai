# Doro.ai - AI-Powered SaaS Monorepo

Welcome to Doro.ai, an AI-powered SaaS application designed to help users build anything with AI assistance. This project is structured as a monorepo, containing both a Next.js frontend and a Node.js Express backend.

## Table of Contents

- [Project Structure](#project-structure)
- [Features](#features)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Local Development](#local-development)
- [Deployment](#deployment)
  - [Frontend (Vercel)](#frontend-vercel)
  - [Backend (Railway/Vercel)](#backend-railwayvercel)
- [Future Integrations (TODO)](#future-integrations-todo)
- [Contributing](#contributing)
- [License](#license)

## Project Structure

This monorepo is organized into two main directories:

```
doro-ai/
├── frontend/             # Next.js application (App Router)
├── backend/              # Node.js Express API
└── README.md
```

## Features

### Frontend (Next.js)

-   **Modern UI:** Dark-themed, full-screen application layout.
-   **Sidebar:** Includes Doro.ai logo, "New Task" button, categories (Students, Business, Content, Tools), and a credits display.
-   **Main Workspace:** Features a chat-style input box, example prompts, and output blocks for Analysis, Content, and Final Result.
-   **Loading States:** Displays 
loading steps (Planning..., Researching..., Writing...). 
-   **Dashboard:** A dedicated dashboard page (`/dashboard`) to display user information, credits remaining, total requests, and current plan (free/premium).

### Backend (Node.js Express)

-   **Express Server:** A robust Node.js Express API.
-   **`/api/run` Endpoint:** Handles AI requests, simulating a multi-agent system (planner, research, content, formatter).
-   **Mocked Multi-Agent System:** Simulates dynamic planning, research, content generation, and formatting with artificial delays and mock data.
-   **In-memory Credit System:** A basic credit system for demo purposes, tracking free (10 credits) and premium (500 credits) users.
-   **Mock PayPal Integration:** An endpoint to simulate upgrading a user to premium and adding credits.

## Getting Started

Follow these instructions to set up and run the Doro.ai project locally.

### Prerequisites

-   Node.js (v18 or higher)
-   npm or Yarn

### Local Development

1.  **Clone the repository (if not already cloned):**

    ```bash
    git clone https://github.com/your-username/doro-ai.git
    cd doro-ai
    ```

2.  **Backend Setup:**

    ```bash
    cd backend
    npm install # or yarn install
    cp .env.example .env
    # Edit .env if needed, but defaults are fine for local development
    npm run dev # or yarn dev
    ```

    The backend server will start on `http://localhost:3000`.

3.  **Frontend Setup:**

    ```bash
    cd ../frontend
    npm install # or yarn install
    cp .env.example .env
    # Ensure NEXT_PUBLIC_API_URL in .env points to your backend (e.g., http://localhost:3000)
    npm run dev # or yarn dev
    ```

    The frontend application will start on `http://localhost:3001`.

    Open your browser and navigate to `http://localhost:3001` to access the Doro.ai application.

## Deployment

### Frontend (Vercel)

1.  **Create a new project on Vercel.**
2.  **Connect your GitHub repository.**
3.  **Configure the project:**
    -   **Framework Preset:** Next.js
    -   **Root Directory:** `frontend`
    -   **Build Command:** `npm run build`
    -   **Output Directory:** `.next`
4.  **Add Environment Variables:**
    -   `NEXT_PUBLIC_API_URL`: Set this to the URL of your deployed backend API (e.g., `https://your-backend-api.railway.app`).
5.  **Deploy.**

### Backend (Railway or Vercel)

#### Deploying to Railway

1.  **Create a new project on Railway.**
2.  **Connect your GitHub repository.**
3.  **Configure the project:**
    -   **Root Directory:** `backend`
    -   **Build Command:** `npm install`
    -   **Start Command:** `npm start`
4.  **Add Environment Variables:**
    -   `PORT`: `3000` (or any desired port)
    -   `FRONTEND_URL`: Set this to the URL of your deployed frontend (e.g., `https://your-frontend.vercel.app`).
5.  **Deploy.**

#### Deploying to Vercel (as Serverless Function)

While Vercel is primarily for frontend, you can deploy a Node.js Express app as a serverless function. This requires additional configuration (e.g., using a `vercel.json` file to define routes and functions). For simplicity, Railway is recommended for the backend.

## Future Integrations (TODO)

-   **OpenAI API:** Integrate with the actual OpenAI API for AI responses. (See `backend/server.js` for placeholder comments).
-   **PayPal Integration:** Implement real PayPal payment processing for credit purchases. (See `backend/server.js` for placeholder comments).
-   **Database (Supabase):** Replace the in-memory credit system with a persistent database solution like Supabase for user management and credit storage. (See `backend/server.js` for placeholder comments).
-   **Authentication:** Implement user authentication (e.g., NextAuth.js).

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

This project is licensed under the MIT License.

---

## FINAL STEP: How to Push and Deploy

1.  **Push Project to GitHub:**

    ```bash
    git init
    git add .
    git commit -m "Initial commit: Doro.ai monorepo setup"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/doro-ai.git # Replace YOUR_USERNAME
    git push -u origin main
    ```

2.  **Deploy Frontend to Vercel:**
    Follow the steps in the [Frontend (Vercel)](#frontend-vercel) section above.

3.  **Deploy Backend to Railway:**
    Follow the steps in the [Backend (Railway or Vercel)](#backend-railwayvercel) section above.

4.  **Connect Frontend to Backend:**
    Ensure the `NEXT_PUBLIC_API_URL` environment variable in your Vercel frontend deployment is set to the public URL of your Railway backend deployment.
