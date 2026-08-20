# Task Management Application

A full-stack task management application built for managing tasks through a React frontend, Express.js REST API, and PostgreSQL database.

## Features

- Create a task
- Edit task title and description
- Mark tasks as completed/incomplete
- Delete tasks
- Search tasks by title
- Filter tasks by All, Completed, or Incomplete
- Combine search and filter functionality

## Tech Stack

### Frontend

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS** + **shadcn/ui**

### Backend

- **Node.js** + **Express.js**
- **Prisma ORM**
- **PostgreSQL**
- **Nodemon**

## Project Structure

```text
task-management-app/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env
│   ├── prisma.config.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
└── README.md
```

## Prerequisites

- Node.js 18+
- npm
- PostgreSQL

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd task-management-app
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"
```

Start the backend:

```bash
npm run dev
```

The backend automatically applies Prisma migrations, generates the Prisma Client, and starts the Express server.

Backend:

```text
http://localhost:3000
```

### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## Application Flow

```text
React Frontend
      │
      │ HTTP Requests
      ▼
Express REST API
      │
      │ Prisma ORM
      ▼
PostgreSQL
```

The frontend communicates with the backend through REST API endpoints. The backend handles the request, uses Prisma to interact with PostgreSQL, and returns the result to the frontend.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Search & Filter

| Request | Description |
|---|---|
| `/api/tasks?search=task` | Search by title |
| `/api/tasks?completed=true` | Get completed tasks |
| `/api/tasks?completed=false` | Get incomplete tasks |
| `/api/tasks?search=task&completed=true` | Search completed tasks |

## Error Handling

The API returns appropriate HTTP status codes for common errors.

| Status | Description |
|---|---|
| `200` | Request successful |
| `201` | Task created |
| `400` | Invalid request |
| `404` | Task not found |
| `500` | Server error |

## Development Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run lint` | Run the linter |

## Notes

- Authentication is not included as it is outside the requirements.
- Due dates, categories, and other additional features are intentionally not included.
- The backend and frontend run as separate development servers.