# Project Sync Sketch

Project Sync Sketch is a self-hostable real-time collaborative whiteboard application. It combines authenticated board management, live drawing, and persistent canvas storage so multiple users can work on the same sketch in a browser.

## Features

- Authentication flow. Users can sign up, sign in, sign out, and refresh their session through a cookie-based `/auth/me` check.
- Board dashboard. Authenticated users can view their boards, create new ones, rename existing boards, and inspect basic board details.
- Live collaboration. Board sessions connect through Socket.IO and broadcast live updates for created, moved, and deleted elements.
- Collaborative presence. Connected users and remote cursors are shown in the board workspace so collaborators can see who is active.
- Canvas drawing tools. The MVP supports rectangles, circles, and text elements, with a color picker for new shapes.
- Direct canvas interaction. Elements can be selected and dragged on the board, and viewers are kept in read-only mode.
- Role-based board access. The backend distinguishes between `OWNER`, `EDITOR`, and `VIEWER` roles and only allows access after token and permission checks.
- Persistent board content. Board metadata and canvas elements are stored in PostgreSQL and reloaded when a board is opened again.
- Route protection and UX states. Auth and dashboard routes are guarded, and the app includes loading, not found, and access denied screens.

## Tech Stack

**Frontend:**

- Framework: Next.js, React and TypeScript
- UI libraries: shadcn/ui, Radix UI, Sonner, Lucide React, and Hugeicons
- State management: local React state plus custom auth and live-board hooks
- Styling: Tailwind CSS 4 with CSS variables
- Canva Libraries: konva and react-konva.

**Backend:**

- Runtime: Node.js with Express
- APIs: REST endpoints
- Real-time: Socket.IO for board synchronization and collaboration
- Validation and auth helpers: zod
- Other Libraries: bcrypt, jsonwebtoken, and cookie-parser

**Database:**

- PostgreSQL with Prisma
- Prisma generates its client into `apps/server/src/generated/prisma`.

## Architecture Overview

The codebase is split into a Next.js client and an Express backend.

The frontend is responsible for rendering the landing page, authentication screens, dashboard, and the board workspace. It hydrates the current session through an auth context, fetches boards over HTTP, and opens a Socket.IO connection once a board is entered.

The backend owns authentication, board CRUD, permission checks, and live synchronization. It verifies the session cookie for HTTP requests, issues a short-lived socket connection token for board entry, and uses Socket.IO rooms to broadcast canvas and presence updates to everyone on the same board.

Canvas content is persisted in PostgreSQL through Prisma, but live presence data such as cursors, connected users, and selection state stays in memory inside the live board manager.

```mermaid
flowchart LR
    Client["Browser<br/>Next.js Client"]

    subgraph Server["Node.js Backend"]
        Express["Express API<br/>REST Endpoints"]
        Socket["Socket.IO<br/>Real-time Engine"]
    end

    Database[(PostgreSQL)]

    Client -->|HTTP Requests| Express
    Client <-->|WebSocket Events| Socket

    Express --> Database
    Socket --> Database

    Socket -->|Broadcast Updates| Client
```

## Project Structure

```
apps/
├── client/
│   └── src/
│       ├── app/
│       │   ├── auth/
│       │   ├── dashboard/
│       │   └── page.tsx
│       ├── components/
│       ├── contexts/
│       ├── hooks/
│       ├── lib/
│       ├── styles/
│       └── types/
└── server/
	├── prisma/
	│   ├── schema.prisma
	│   └── migrations/
	└── src/
		├── modules/
		│   ├── auth/
		│   ├── board/
		│   └── live/
		├── shared/
		│   ├── middlewares/
		│   ├── types/
		│   └── utils/
		└── generated/prisma/
```

The `client` app contains the board UI, shared components, auth context, and board/socket hooks. The `server` app contains the REST API, socket handlers, Prisma schema, middleware, and shared utilities for validation, JWT handling, and password hashing.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm 10
- A PostgreSQL database

### Installation

```bash
npm install
```

### Environment Setup

Create the required environment files for each app and set the variables documented below.

For the server, generate Prisma artifacts and apply the schema to your database from `apps/server`:

```bash
npm run prisma-generate --workspace=@sync-sketch/server
```

If you need to update the database schema, run Prisma migrations from the server workspace with the Prisma CLI.

### Run Locally

Start both workspaces through Turbo:

```bash
npm run dev
```

You can also run the apps separately:

```bash
npm run dev-client
npm run server
```

For production-style runs after building:

```bash
npm run build
npm run start-client
npm run start-server
```

## Environment Variables

| Variable                   | Purpose                                                                                         |
| -------------------------- | ----------------------------------------------------------------------------------------------- |
| `DATABASE_URL`             | PostgreSQL connection string used by Prisma at runtime.                                         |
| `DATABASE_DIRECT_URL`      | Direct PostgreSQL connection string used by Prisma configuration and migrations.                |
| `JWT_SECRET`               | Secret used to sign and verify the HTTP session JWT.                                            |
| `SOCKET_TOKEN_SECRET`      | Secret used to sign and verify the short-lived board connection token.                          |
| `CLIENT_URL`               | Allowed browser origin for the backend CORS configuration. Defaults to `http://localhost:3000`. |
| `SERVER_PORT`              | Port used by the Express server. Defaults to `5500`.                                            |
| `ENVIRONMENT`              | Controls cookie settings for local development versus production. Defaults to `production`.     |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL for the browser HTTP client. Defaults to `http://localhost:5500/api`.                  |
| `NEXT_PUBLIC_SOCKET_URL`   | Socket.IO endpoint used by the board workspace in the browser.                                  |

## Usage

1. Start the client and server with the environment configured.
2. Create an account or sign in through the auth pages.
3. Open the dashboard to create a board, rename it, or inspect its details.
4. Open a board to enter the live canvas workspace.
5. Add rectangles, circles, or text, then drag elements around the board.
6. Watch connected users and remote cursors update in real time while edits are saved to the database.

Viewer access is read-only, while editable boards are available to owners and approved editors.

## Author

### Neelabh Priyam Jha

**GitHub:** [athena-seguace](https://github.com/athena-seguace)  
**Website:** [npjha.com](https://npjha.com)  
**LinkedIn:** [Neelabh Priyam Jha](https://www.linkedin.com/in/neelabh-priyam-jha)  
**Twitter (X):** [@athena-seguace](https://twitter.com/athena-seguace)

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
