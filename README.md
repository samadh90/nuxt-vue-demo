# nuxt-vue-demo

A full-stack demo app built with **Nuxt 3**, **Vue 3**, **Tailwind CSS** and **Prisma** (SQLite). Features a Tasks CRUD, a Contact form, and a Messages inbox — all secured by a Bearer token.

## Stack

| Layer     | Tech                        |
| --------- | --------------------------- |
| Framework | Nuxt 3                      |
| Language  | TypeScript (strict mode)    |
| Styling   | Tailwind CSS                |
| ORM       | Prisma (SQLite)             |
| API auth  | Bearer token (`API_SECRET`) |

## Project structure

```
├── pages/
│   ├── index.vue           # Home
│   ├── about.vue           # About
│   ├── services.vue        # Services
│   ├── tasks.vue           # Tasks CRUD
│   ├── contact.vue         # Contact form
│   └── messages.vue        # Messages inbox (read/reply)
├── composables/
│   └── useApi.ts           # Typed fetch helpers (get, post, patch, del)
├── server/
│   ├── api/
│   │   ├── tasks/          # Tasks REST endpoints
│   │   └── contacts/       # Contacts REST endpoints
│   ├── middleware/
│   │   └── auth.ts         # Bearer token validation for /api/* routes
│   └── utils/
│       └── prisma.ts       # Shared Prisma client instance
├── prisma/
│   ├── schema.prisma       # Task + Contact models
│   └── migrations/
├── prisma.config.ts        # Prisma config (reads DATABASE_URL from env)
├── tailwind.config.ts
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
npm run db:migrate

# Start dev server
npm run dev
```

## API

All routes are protected by a `Authorization: Bearer <API_SECRET>` header.

### Tasks

| Method | Route            | Description    |
| ------ | ---------------- | -------------- |
| GET    | `/api/tasks`     | List all tasks |
| POST   | `/api/tasks`     | Create a task  |
| PATCH  | `/api/tasks/:id` | Update a task  |
| DELETE | `/api/tasks/:id` | Delete a task  |

### Contacts

| Method | Route               | Description           |
| ------ | ------------------- | --------------------- |
| GET    | `/api/contacts`     | List all messages     |
| POST   | `/api/contacts`     | Submit a contact form |
| PATCH  | `/api/contacts/:id` | Toggle read/unread    |

## Scripts

| Command                   | Description                          |
| ------------------------- | ------------------------------------ |
| `npm run dev`             | Kill port 3000 then start dev server |
| `npm run build`           | Build for production                 |
| `npm run preview`         | Preview production build             |
| `npm run generate`        | Generate static site                 |
| `npm run format`          | Format all files with Prettier       |
| `npm run format:check`    | Check formatting without writing     |
| `npm run db:generate`     | Regenerate Prisma client             |
| `npm run db:migrate`      | Run Prisma migrations (dev)          |
| `npm run db:migrate:prod` | Deploy migrations (production)       |
| `npm run db:reset`        | Reset DB and re-apply migrations     |
| `npm run db:seed`         | Seed the database                    |
| `npm run db:studio`       | Open Prisma Studio                   |
