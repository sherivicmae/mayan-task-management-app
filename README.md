# Task Management API — Backend

RESTful API for managing tasks, built with Express and Prisma ORM backed by PostgreSQL.

## Tech Stack

- **Runtime:** Node.js (CommonJS)
- **Framework:** Express 5
- **ORM:** Prisma 7
- **Database:** PostgreSQL
- **Dev Tools:** Nodemon

## Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── migrations/            # Migration history
├── src/
│   ├── server.js              # Entry point, Express app setup
│   ├── db/prisma.js           # Prisma client singleton
│   ├── controllers/
│   │   └── taskController.js  # Request handlers
│   └── routes/
│       └── taskRoutes.js      # Route definitions
├── requests.http              # Example HTTP requests
└── package.json
```

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**

   Create a `.env` file with your PostgreSQL connection string:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/taskdb
   ```

3. **Run migrations**
   ```bash
   npx prisma migrate dev
   ```

4. **Start the server**
   ```bash
   npm run dev    # Development (with nodemon)
   npm start      # Production
   ```

   Server runs on `http://localhost:3000`.

## Data Model

### Task

| Field       | Type     | Notes                    |
|-------------|----------|--------------------------|
| id          | Int      | Auto-increment, primary  |
| title       | String   | Required                 |
| description | String   | Required                 |
| completed   | Boolean  | Defaults to `false`      |
| createdAt   | DateTime | Auto-set on creation     |
| updatedAt   | DateTime | Auto-updated on modify   |

## API Endpoints

### Create a Task
```
POST /api/tasks
```
```json
{ "title": "Learn Prisma", "description": "Set up a Node project" }
```
**Response:** `201 Created`

---

### Get All Tasks
```
GET /api/tasks
```

**Query Parameters (optional):**

| Param     | Description                          |
|-----------|--------------------------------------|
| `search`  | Filter by title (case-insensitive)   |
| `completed` | `"true"` or `"false"` — filter by status |

Examples:
- `GET /api/tasks?search=express`
- `GET /api/tasks?completed=true`
- `GET /api/tasks?search=node&completed=false`

Tasks are returned ordered by `createdAt` descending.

---

### Get Task by ID
```
GET /api/tasks/:id
```

**Response:** `200 OK` or `404 Not Found`

---

### Update a Task
```
PATCH /api/tasks/:id
```
```json
{ "title": "Updated title", "completed": true }
```

All fields are optional. Send only the fields you want to change.

**Response:** `200 OK`, `400 Bad Request`, or `404 Not Found`

---

### Delete a Task
```
DELETE /api/tasks/:id
```

**Response:** `200 OK` or `404 Not Found`

## Validation Rules

- `title` and `description` must be non-empty strings on create
- `completed` must be a boolean on update
- Task IDs must be positive integers
- `completed` query param must be `"true"` or `"false"`

## CORS

Allowed origin: `http://localhost:5173` (Vite dev server)
