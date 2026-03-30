# nuxt-vue-demo

A full-stack demo app built with **Nuxt 3**, **Vue 3**, and **Prisma** (SQLite). It exposes a simple Tasks CRUD API secured by a Bearer token, and a frontend to interact with it.

## Stack

| Layer     | Tech                        |
| --------- | --------------------------- |
| Framework | Nuxt 3                      |
| Language  | TypeScript (strict mode)    |
| ORM       | Prisma (SQLite)             |
| API auth  | Bearer token (`API_SECRET`) |

## Project structure

```
├── pages/              # Vue pages (index, about, services, tasks)
├── composables/
│   └── useApi.ts       # Typed fetch helpers (get, post, patch, del)
├── server/
│   ├── api/tasks/      # REST endpoints (GET, POST, PATCH, DELETE)
│   ├── middleware/
│   │   └── auth.ts     # Bearer token validation for /api/* routes
│   └── utils/
│       └── prisma.ts   # Shared Prisma client instance
├── prisma/
│   ├── schema.prisma   # Task model (id, title, done, createdAt, updatedAt)
│   └── migrations/
├── prisma.config.ts    # Prisma config (reads DATABASE_URL from env)
└── nuxt.config.ts
```

## Setup

```bash
# Install dependencies
npm install

# Copy and fill environment variables
cp .env.example .env
```

`.env` required variables:

```env
DATABASE_URL="file:./dev.db"
API_SECRET="your-secret-here"
```

```bash
# Run database migrations
npx prisma migrate dev

# Start dev server
npm run dev
```

## API

All routes are protected by a `Authorization: Bearer <API_SECRET>` header.

| Method | Route            | Description    |
| ------ | ---------------- | -------------- |
| GET    | `/api/tasks`     | List all tasks |
| POST   | `/api/tasks`     | Create a task  |
| PATCH  | `/api/tasks/:id` | Update a task  |
| DELETE | `/api/tasks/:id` | Delete a task  |

## Scripts

| Command            | Description              |
| ------------------ | ------------------------ |
| `npm run dev`      | Start development server |
| `npm run build`    | Build for production     |
| `npm run preview`  | Preview production build |
| `npm run generate` | Generate static site     |
