import { Link, useParams } from "react-router-dom";
import { PageMessage } from "../components/PageMessage";
import { ReviewCard } from "../components/ReviewCard";
import { useMovieDetails } from "../hooks/useMovieDetails";
import {
  formatReleaseDate,
  formatRuntime,
  formatScore,
  formatScoreLabel,
} from "../utils/formatters";

type MovieDetailsContentProps = {
  movieId: string;
};

function MovieDetailsContent({ movieId }: MovieDetailsContentProps) {
  const { movie, isLoading, error } = useMovieDetails(movieId);

  if (isLoading) {
    return (
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="surface-card aspect-3/4 animate-pulse rounded-4xl bg-white/5" />
        <div className="space-y-4">
          <div className="h-4 w-32 animate-pulse rounded-full bg-white/10" />
          <div className="h-16 w-2/3 animate-pulse rounded-2xl bg-white/10" />
          <div className="h-6 w-48 animate-pulse rounded-full bg-white/10" />
          <div className="h-5 w-full animate-pulse rounded-full bg-white/10" />
          <div className="h-5 w-5/6 animate-pulse rounded-full bg-white/10" />
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <PageMessage
        eyebrow="Movie unavailable"
        title="The details page could not be loaded"
        description={error ?? "The selected movie was not returned by the API."}
        action={
          <Link
            to="/"
            className="rounded-full border border-amber-200/25 bg-amber-300/10 px-5 py-3 text-sm font-semibold text-amber-100 transition hover:bg-amber-300/15"
          >
            Back to all movies
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-8 sm:space-y-10">
      <Link
        to="/"
        className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/8"
      >
        Back to all movies
      </Link>

      <section className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
        <div className="poster-glow surface-card overflow-hidden rounded-4xl">
          {movie.posterUrl ? (
            <img
              src={movie.posterUrl}
              alt={`${movie.title} poster`}
              className="aspect-3/4 h-full w-full object-cover"
            />
          ) : (
            <div className="flex aspect-3/4 items-end bg-[linear-gradient(165deg,#1c2942,#090d18)] p-6 sm:p-8">
              <p className="font-display text-4xl leading-none text-white sm:text-6xl">
                {movie.title}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <p className="text-xs tracking-[0.24em] text-amber-100 uppercase">
              Movie details
            </p>
            <h1 className="font-display text-balance text-5xl leading-none text-white sm:text-7xl">
              {movie.title}
            </h1>

            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-amber-200/25 bg-amber-300/10 px-4 py-2 font-semibold text-amber-100">
                {formatScore(movie.averageScore)}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                {formatScoreLabel(movie.averageScore)}
              </span>
              {movie.releaseYear ? (
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  Released {movie.releaseYear}
                </span>
              ) : null}
              {movie.reviewCount ? (
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  {movie.reviewCount} published reviews
                </span>
              ) : null}
            </div>
          </div>

          <div className="surface-card rounded-4xl p-6 sm:p-7">
            <p className="text-xs tracking-[0.22em] text-slate-400 uppercase">
              Quick facts
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs tracking-[0.18em] text-slate-400 uppercase">
                  Rating
                </p>
                <p className="mt-2 text-base font-semibold text-white sm:text-lg">
                  {formatScore(movie.averageScore)}
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs tracking-[0.18em] text-slate-400 uppercase">
                  Release date
                </p>
                <p className="mt-2 text-base font-semibold text-white sm:text-lg">
                  {formatReleaseDate(movie.releaseDate)}
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs tracking-[0.18em] text-slate-400 uppercase">
                  Run time
                </p>
                <p className="mt-2 text-base font-semibold text-white sm:text-lg">
                  {formatRuntime(movie.runtime)}
                </p>
              </div>
            </div>
          </div>

          <div className="surface-card rounded-4xl p-6 sm:p-7">
            <p className="text-xs tracking-[0.22em] text-slate-400 uppercase">
              Overview
            </p>
            <p className="mt-4 text-base leading-8 text-slate-200">
              {movie.overview ||
                "No movie summary was provided by the API for this title."}
            </p>
          </div>

          <section className="space-y-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs tracking-[0.22em] text-slate-400 uppercase">
                  Published reactions
                </p>
                <h2 className="font-display text-4xl leading-none text-white sm:text-5xl">
                  Critic reviews
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-7 text-slate-300">
                Each review includes the critic name as required, plus score and
                publication date when available.
              </p>
            </div>

            {movie.reviews.length > 0 ? (
              <div className="space-y-4">
                {movie.reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <PageMessage
                eyebrow="No published reviews"
                title="Critics have not weighed in yet"
                description="This movie exists in the catalog, but the API did not return any published critic reviews for it."
              />
            )}
          </section>
        </div>
      </section>
    </div>
  );
}

export function MovieDetailsPage() {
  const { movieId } = useParams();
  if (!movieId) {
    return (
      <PageMessage
        eyebrow="Movie unavailable"
        title="The details page could not be loaded"
        description="The selected movie could not be found in the route parameters."
        action={
          <Link
            to="/"
            className="rounded-full border border-amber-200/25 bg-amber-300/10 px-5 py-3 text-sm font-semibold text-amber-100 transition hover:bg-amber-300/15"
          >
            Back to all movies
          </Link>
        }
      />
    );
  }

  return <MovieDetailsContent key={movieId} movieId={movieId} />;
}
