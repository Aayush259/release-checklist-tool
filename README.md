# Release Checklist Tool

A small single-page release checklist application built with Next.js, Prisma, and PostgreSQL. It lets developers create releases, track shared checklist steps, edit release notes, and delete releases.

## Features

- View all releases in one list
- Create a release with a name, due date, and optional additional information
- Check and uncheck release checklist steps
- Edit release information and additional remarks
- Automatically compute release status from checklist completion
- Delete releases

## Tech Stack

- Next.js 16 App Router
- React 19
- Prisma 7
- PostgreSQL
- Tailwind CSS

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file and set your PostgreSQL connection string:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

3. Apply database migrations:

```bash
npm run db:deploy
```

For local development where you want Prisma to create or update the database interactively, you can use:

```bash
npm run db:migrate
```

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`.

## Useful Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run db:generate
npm run db:migrate
npm run db:deploy
```

## API Endpoints

### `GET /api/release`

Returns all releases ordered by date.

### `POST /api/release`

Creates a new release.

Request body:

```json
{
  "name": "Version 1.0.1",
  "date": "2026-05-31",
  "githubPrsMerged": false,
  "changelogUpdated": false,
  "testsPassing": false,
  "githubReleaseCreated": false,
  "deployedDemo": false,
  "testedDemo": false,
  "deployedProduction": false,
  "remarks": "Optional notes"
}
```

### `GET /api/release/:id`

Returns a single release by ID.

### `PATCH /api/release/:id`

Updates release fields, checklist steps, or remarks. The API computes `status` from the submitted checklist state.

### `DELETE /api/release/:id`

Deletes a release by ID.

## Database Schema

The app stores one main model: `Release`.

```prisma
enum ReleaseStatus {
  PLANNED @map("planned")
  ONGOING @map("ongoing")
  DONE    @map("done")

  @@map("release_status")
}

model Release {
  id                    String        @id @default(cuid())
  name                  String
  date                  DateTime
  status                ReleaseStatus @default(PLANNED)
  githubPrsMerged       Boolean       @default(false) @map("github_prs_merged")
  changelogUpdated      Boolean       @default(false) @map("changelog_updated")
  testsPassing          Boolean       @default(false) @map("tests_passing")
  githubReleaseCreated  Boolean       @default(false) @map("github_release_created")
  deployedDemo          Boolean       @default(false) @map("deployed_demo")
  testedDemo            Boolean       @default(false) @map("tested_demo")
  deployedProduction    Boolean       @default(false) @map("deployed_production")
  remarks               String?       @map("remarks")
  createdAt             DateTime      @default(now()) @map("created_at")
  updatedAt             DateTime      @updatedAt @map("updated_at")

  @@index([date])
  @@index([status])
  @@map("releases")
}
```

## Status Rules

Release status is computed by the API from the seven checklist steps:

- `planned`: no steps completed
- `ongoing`: at least one step completed, but not all
- `done`: all steps completed

## Deployment

Deploy the app on a Next.js-compatible platform such as Vercel, Render, or Netlify. Set `DATABASE_URL` in the hosting provider environment variables and run Prisma migrations with:

```bash
npm run db:deploy
```
