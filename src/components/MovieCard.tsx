import { Link } from "react-router-dom";
import type { MovieListItem } from "../types/movie";
import { formatScore, formatScoreLabel } from "../utils/formatters";

type MovieCardProps = {
  movie: MovieListItem;
};

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link
      to={`/movies/${movie.id}`}
      className="group surface-card flex h-full flex-col overflow-hidden rounded-4xl transition duration-300 hover:-translate-y-1 hover:border-amber-200/25 hover:bg-[rgba(16,23,38,0.95)]"
    >
      <div className="poster-glow relative aspect-3/4 overflow-hidden bg-slate-900">
        {movie.posterUrl ? (
          <img
            src={movie.posterUrl}
            alt={`${movie.title} poster`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-end bg-[linear-gradient(160deg,#1c2942,#0a0d18)] p-6">
            <p className="font-display text-4xl leading-none text-white">
              {movie.title}
            </p>
          </div>
        )}

        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(6,9,16,0.85)_100%)]" />

        <div className="absolute left-5 top-5 inline-flex rounded-full border border-amber-200/30 bg-black/35 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-amber-100 uppercase backdrop-blur-md">
          {formatScore(movie.averageScore)}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs tracking-[0.22em] text-slate-400 uppercase">
              {movie.releaseYear ?? "Now Showing"}
            </p>
            {movie.reviewCount ? (
              <p className="text-xs text-slate-400">
                {movie.reviewCount} critic reviews
              </p>
            ) : null}
          </div>

          <h2 className="font-display text-4xl leading-none text-white">
            {movie.title}
          </h2>

          {movie.overview ? (
            <p className="line-clamp-3 text-sm leading-6 text-slate-300">
              {movie.overview}
            </p>
          ) : (
            <p className="text-sm leading-6 text-slate-400">
              Open the details page to read critic reactions and explore the
              movie further.
            </p>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm">
          <span className="font-medium text-slate-200">
            {formatScoreLabel(movie.averageScore)}
          </span>
          <span className="rounded-full bg-white/6 px-3 py-1 font-semibold text-white transition group-hover:bg-amber-300/15 group-hover:text-amber-100">
            Read reviews
          </span>
        </div>
      </div>
    </Link>
  );
}
