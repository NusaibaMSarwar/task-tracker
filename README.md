# Task Tracker — MERN Stack

A full-stack Task Tracker app: create, view, update, delete, filter, and sort tasks, built with React (Vite), Node.js/Express, and MongoDB.

```
task-tracker/
├── backend/     Express REST API + MongoDB (Mongoose)
└── frontend/    React (Vite) UI
```

## Features

- Full CRUD on tasks (title, description, status, priority, due date)
- Server-side **and** client-side form validation
- REST API with filtering (`status`, `priority`) and sorting (`sortBy`, `order`)
- Responsive, mobile-friendly UI
- Dynamic updates with no page refresh (React state + toast notifications)
- Reusable components (`TaskForm`, `TaskItem`, `TaskList`, `FilterBar`)
- Environment-variable driven config on both ends
- Centralized error handling middleware on the API

---

## 1. Run it locally (5 minutes)

### Backend
```bash
cd backend
npm install
cp .env.example .env     # then fill in MONGO_URI (see step 2 below)
npm run dev               # http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env      # default already points at localhost:5000, fine for local dev
npm run dev                # http://localhost:5173
```

Open `http://localhost:5173` — the app talks to the API automatically.

---

## 2. Get a free MongoDB database (2 minutes)

1. Go to [mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register) and create a free account/cluster (the M0 free tier).
2. Database Access → add a user with a username/password.
3. Network Access → Add IP Address → **Allow access from anywhere** (`0.0.0.0/0`) — fastest option for a quick deployment.
4. Database → Connect → "Drivers" → copy the connection string, it looks like:
   `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/task-tracker?retryWrites=true&w=majority`
5. Paste it into `backend/.env` as `MONGO_URI`.

---

## 3. Push to GitHub

```bash
cd task-tracker
git init
git add .
git commit -m "Task Tracker MERN app"
git branch -M main
git remote add origin https://github.com/<your-username>/task-tracker.git
git push -u origin main
```

(`.env` files are already in `.gitignore` — never commit real credentials.)

---

## 4. Deploy (fastest free options)

### Backend → Render
1. [render.com](https://render.com) → New → Web Service → connect your GitHub repo.
2. Root directory: `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables: `MONGO_URI`, `CLIENT_ORIGIN` (set this once you know your frontend URL, e.g. `https://your-app.vercel.app`), `PORT` is set automatically by Render.
6. Deploy → copy the live URL, e.g. `https://task-tracker-api.onrender.com`.

> Render's free tier spins down when idle and the first request after that can take ~30–50s to wake up — normal, not a bug.

### Frontend → Vercel
1. [vercel.com](https://vercel.com) → New Project → import the same GitHub repo.
2. Root directory: `frontend`
3. Framework preset: Vite (auto-detected). Build command `npm run build`, output `dist` (defaults are correct).
4. Add environment variable: `VITE_API_URL` = `https://task-tracker-api.onrender.com/api/tasks` (your Render URL + `/api/tasks`).
5. Deploy → copy the live URL, e.g. `https://task-tracker.vercel.app`.

### Final step
Go back to Render and set `CLIENT_ORIGIN` to your real Vercel URL, then redeploy the backend so CORS allows it.

*(Netlify works the same way as Vercel if you prefer it; Railway works the same way as Render.)*

---

## API Reference

Base URL: `/api/tasks`

| Method | Endpoint         | Description                                  |
|--------|------------------|-----------------------------------------------|
| GET    | `/api/tasks`     | List tasks. Query params: `status`, `priority`, `sortBy` (`createdAt`\|`dueDate`\|`priority`\|`title`), `order` (`asc`\|`desc`) |
| GET    | `/api/tasks/:id` | Get a single task                            |
| POST   | `/api/tasks`     | Create a task — body: `{ title, description, status, priority, dueDate }` (`title` required) |
| PUT    | `/api/tasks/:id` | Update a task (same body shape)              |
| DELETE | `/api/tasks/:id` | Delete a task                                |

All responses are shaped as `{ success, data }` or `{ success: false, message }` on error.

---

## Tech notes

- **Validation**: Mongoose schema validation (required/min/max/enum) on the server, plus inline field validation in `TaskForm.jsx` on the client.
- **No-refresh updates**: all CRUD actions update React state directly from the API response — no `window.location.reload()` anywhere.
- **Notifications**: a small `ToastProvider` context shows success/error toasts after each action.
- **Filtering/sorting (bonus)**: handled server-side via query params, not just client-side array filtering, so it scales with real data.
