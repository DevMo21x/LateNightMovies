# Late Night Movies

Public-facing React app for browsing movies and reading published critic reviews.

## Stack

- React 19
- Vite 8
- TypeScript
- Tailwind CSS 4
- React Router 7

## Features

- Home page showing all movies with poster, title, and average critic score
- Movie details page with published critic reviews
- Critic names shown on every review card
- Responsive layout designed for mobile, tablet, and desktop
- Configurable API base URL for connecting to the backend built in earlier sprints

## Environment Variables

Copy `.env.example` into `.env` and point it at your API.

```bash
VITE_API_BASE_URL=http://localhost:8080
VITE_MOVIES_PATH=/movies
```

The app assumes the following endpoints by default:

- `GET /movies`
- `GET /movies/:movieId`
- `GET /movies/:movieId/reviews`

The response adapters are defensive and can handle several common field name variations, but aligning the API to the structure above is the cleanest option.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Notes

- The UI is intentionally cinematic rather than dashboard-like.
- Empty, loading, and error states are handled on both major routes.
- Movie scores are normalized to a 5-point display scale when the API returns 10-point or 100-point values.
