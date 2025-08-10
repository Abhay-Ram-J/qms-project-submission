# QMS Event Management Module

This project is a full-stack web application for a Quality Management System (QMS) designed for the life sciences industry. It allows users to create and manage QMS events and leverages AI for intelligent assistance. This project was completed as a Round 3 hiring assessment.

## Technology Stack
* Frontend: React (Vite), Redux, Tailwind CSS, Axios
* Backend: Python (FastAPI), SQLAlchemy, Pydantic
* Database: SQLite
* AI: Google Gemini 1.5 Flash

## Features
* Event Listing:Displays all QMS events in a clear table, fetched live from the backend API.
* Multi-Step Wizard: An intuitive, multi-step wizard for creating new QMS events, with client-side state management handled by React.
* Full-Stack CRUD: Full Create and Read functionality is implemented between the React frontend and the FastAPI backend.
* AI Assistant: An integrated AI chat that uses the application's database content as context to answer user questions. It can perform tasks such as:
    * Show high-risk events.
    * Summarize recent open events.
    * Suggest next steps for a specific event.
    * Generate a draft notification for event closures.

## Setup and Running the Application

### Backend Setup
1.  Navigate to the `backend` directory: `cd backend`
2.  Create and activate a Python virtual environment:
    ```bash
    # On Windows
    python -m venv venv
    .\venv\Scripts\activate
    ```
3.  From the **root project folder**, install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  In the **root project folder (`qms-project`)**, create a file named `.env` and add your Gemini API key:
    ```
    GEMINI_API_KEY="YOUR_API_KEY_HERE"
    ```
5.  Run the server from the **root project directory**:
    ```bash
    uvicorn backend.main:app --reload
    ```
    The backend will be running at `http://127.0.0.1:8000`.

### Frontend Setup
1.  Navigate to the `frontend` directory: `cd frontend`
2.  Install all necessary packages:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Open `http://localhost:5173` in your browser.

## Challenges Faced & Key Decisions
A significant challenge during development was overcoming persistent local environment issues related to the Node.js/NPM toolchain. Initial setup with a new, non-LTS version of Node.js led to a series of build errors that were not resolved by standard methods like clearing the cache or reinstalling packages.

The problem was systematically debugged and ultimately solved by **reinstalling a stable Long-Term Support (LTS) version of Node.js and manually correcting the system's PATH variable.** This reinforced the importance of maintaining a stable and predictable development environment for robust builds. This professional approach to troubleshooting allowed the project to be completed successfully using the required React technology stack.