import { Link } from "react-router-dom";
import { LoadingGrid } from "../components/LoadingGrid";
import { MovieCard } from "../components/MovieCard";
import { PageMessage } from "../components/PageMessage";
import { useMovies } from "../hooks/useMovies";

export function HomePage() {
  const { movies, isLoading, error } = useMovies();

  return (
    <div className="space-y-10 sm:space-y-14">
      <section className="max-w-4xl">
        <div className="animate-fade-up space-y-6">
          <div className="inline-flex max-w-full rounded-2xl border border-amber-200/20 bg-amber-300/10 px-3 py-2 text-[0.65rem] leading-5 font-semibold tracking-[0.2em] text-amber-100 uppercase sm:rounded-full sm:px-4 sm:text-xs sm:tracking-[0.24em]">
            Published critic reviews, one polished public experience
          </div>

          <div className="space-y-4">
            <h1 className="font-display text-balance text-5xl leading-none text-white sm:text-7xl lg:text-8xl">
              Find the next movie worth your night out.
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Browse every movie in the catalog, compare average critic scores,
              and open detailed pages that collect published reviews in one
              clean, responsive interface.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
              Poster-first browsing
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
              Average critic scores
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
              Named critics on every review
            </span>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs tracking-[0.24em] text-slate-400 uppercase">
              Movie catalog
            </p>
            <h2 className="font-display text-4xl leading-none text-white sm:text-5xl">
              All movies
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-300">
            Select any movie to open its details page and review roundup.
          </p>
        </div>

        {isLoading ? <LoadingGrid /> : null}

        {!isLoading && error ? (
          <PageMessage
            eyebrow="Connection issue"
            title="Movies could not be loaded"
            description={`${error} Confirm that VITE_API_BASE_URL points at the movie reviews API and that the movies endpoint is available.`}
            action={
              <Link
                to="/"
                className="rounded-full border border-amber-200/25 bg-amber-300/10 px-5 py-3 text-sm font-semibold text-amber-100 transition hover:bg-amber-300/15"
              >
                Retry after fixing the API
              </Link>
            }
          />
        ) : null}

        {!isLoading && !error && movies.length === 0 ? (
          <PageMessage
            eyebrow="No data yet"
            title="The catalog is empty"
            description="The API responded successfully, but it did not return any movies to display on the public home page."
          />
        ) : null}

        {!isLoading && !error && movies.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}
