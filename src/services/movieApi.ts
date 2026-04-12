import type { CriticReview, MovieDetails, MovieListItem } from "../types/movie";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080"
).replace(/\/$/, "");
const MOVIES_PATH = import.meta.env.VITE_MOVIES_PATH ?? "/movies";

function buildUrl(path: string) {
  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

async function requestJson(path: string, signal?: AbortSignal) {
  const response = await fetch(buildUrl(path), {
    headers: {
      Accept: "application/json",
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}.`);
  }

  return (await response.json()) as unknown;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : null;
}

function asArray(value: unknown): unknown[] {
  if (Array.isArray(value)) {
    return value;
  }

  if (asRecord(value)) {
    const record = asRecord(value);
    const candidates = ["data", "results", "movies", "items", "reviews"];

    for (const key of candidates) {
      const nestedValue = record?.[key];

      if (Array.isArray(nestedValue)) {
        return nestedValue;
      }
    }
  }

  return [];
}

function getString(value: unknown): string | null {
  if (typeof value === "string") {
    const trimmedValue = value.trim();
    return trimmedValue.length > 0 ? trimmedValue : null;
  }

  return null;
}

function getNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string" && value.trim().length > 0) {
    const parsedValue = Number(value);
    return Number.isFinite(parsedValue) ? parsedValue : null;
  }

  return null;
}

function pickFirstString(record: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = getString(record[key]);

    if (value) {
      return value;
    }
  }

  return null;
}

function pickFirstNumber(record: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = getNumber(record[key]);

    if (value !== null) {
      return value;
    }
  }

  return null;
}

function normalizeScore(rawScore: number | null) {
  if (rawScore === null) {
    return null;
  }

  if (rawScore > 5 && rawScore <= 10) {
    return Number((rawScore / 2).toFixed(1));
  }

  if (rawScore > 10 && rawScore <= 100) {
    return Number((rawScore / 20).toFixed(1));
  }

  return Number(Math.max(0, Math.min(rawScore, 5)).toFixed(1));
}

function normalizeMovie(item: unknown): MovieListItem | null {
  const record = asRecord(item);

  if (!record) {
    return null;
  }

  const id = pickFirstString(record, ["id", "movieId", "_id", "slug"]);
  const title = pickFirstString(record, ["title", "name", "movieTitle"]);

  if (!id || !title) {
    return null;
  }

  return {
    id,
    title,
    posterUrl: pickFirstString(record, [
      "posterUrl",
      "poster",
      "posterImageUrl",
      "imageUrl",
    ]),
    averageScore: normalizeScore(
      pickFirstNumber(record, [
        "averageScore",
        "averageCriticScore",
        "avgScore",
        "rating",
        "score",
      ]),
    ),
    reviewCount: pickFirstNumber(record, [
      "reviewCount",
      "reviewsCount",
      "publishedReviewsCount",
    ]),
    releaseYear: pickFirstNumber(record, ["releaseYear", "year"]),
    overview: pickFirstString(record, ["overview", "description", "synopsis"]),
  };
}

function normalizeReview(item: unknown): CriticReview | null {
  const record = asRecord(item);

  if (!record) {
    return null;
  }

  const criticRecord = asRecord(record.critic);
  const criticName =
    pickFirstString(record, ["criticName", "reviewerName", "author", "name"]) ??
    pickFirstString(criticRecord ?? {}, ["name", "fullName"]);
  const content = pickFirstString(record, [
    "content",
    "review",
    "reviewText",
    "body",
    "comment",
  ]);

  if (!criticName || !content) {
    return null;
  }

  const status = pickFirstString(record, ["status"]);
  const isPublishedFlag = record.isPublished;
  const isPublished =
    isPublishedFlag === undefined
      ? status === null || status.toLowerCase() === "published"
      : Boolean(isPublishedFlag);

  if (!isPublished) {
    return null;
  }

  return {
    id:
      pickFirstString(record, ["id", "reviewId", "_id"]) ??
      `${criticName}-${content.slice(0, 24).replace(/\s+/g, "-").toLowerCase()}`,
    criticName,
    headline: pickFirstString(record, ["headline", "title"]),
    content,
    score: normalizeScore(
      pickFirstNumber(record, ["score", "rating", "stars"]),
    ),
    publishedAt: pickFirstString(record, ["publishedAt", "date", "createdAt"]),
  };
}

function normalizeMovieDetails(
  moviePayload: unknown,
  reviewsPayload?: unknown,
): MovieDetails | null {
  const baseMovie = normalizeMovie(moviePayload);

  if (!baseMovie) {
    return null;
  }

  const movieRecord = asRecord(moviePayload) ?? {};
  const nestedReviews = Array.isArray(movieRecord.reviews)
    ? movieRecord.reviews
    : [];
  const externalReviews = asArray(reviewsPayload);
  const normalizedReviews = [...nestedReviews, ...externalReviews]
    .map((review) => normalizeReview(review))
    .filter((review): review is CriticReview => review !== null);

  return {
    ...baseMovie,
    reviews: normalizedReviews,
    reviewCount: normalizedReviews.length || baseMovie.reviewCount,
  };
}

export async function fetchMovies(signal?: AbortSignal) {
  const payload = await requestJson(MOVIES_PATH, signal);
  return asArray(payload)
    .map((movie) => normalizeMovie(movie))
    .filter((movie): movie is MovieListItem => movie !== null);
}

export async function fetchMovieDetails(movieId: string, signal?: AbortSignal) {
  const moviePayload = await requestJson(`${MOVIES_PATH}/${movieId}`, signal);
  const movieRecord = asRecord(moviePayload);

  let reviewsPayload: unknown;
  if (!Array.isArray(movieRecord?.reviews)) {
    try {
      reviewsPayload = await requestJson(
        `${MOVIES_PATH}/${movieId}/reviews`,
        signal,
      );
    } catch {
      reviewsPayload = [];
    }
  }

  const normalizedMovie = normalizeMovieDetails(moviePayload, reviewsPayload);

  if (!normalizedMovie) {
    throw new Error(
      "The API response did not match the expected movie format.",
    );
  }

  return normalizedMovie;
}
