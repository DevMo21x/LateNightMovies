import { useEffect, useState } from "react";
import { fetchMovieDetails } from "../services/movieApi";
import type { MovieDetails } from "../types/movie";

type MovieDetailsState = {
  movie: MovieDetails | null;
  isLoading: boolean;
  error: string | null;
};

const loadingState: MovieDetailsState = {
  movie: null,
  isLoading: true,
  error: null,
};

export function useMovieDetails(movieId: string) {
  const [state, setState] = useState<MovieDetailsState>(loadingState);

  useEffect(() => {
    const abortController = new AbortController();

    fetchMovieDetails(movieId, abortController.signal)
      .then((movie) => {
        setState({ movie, isLoading: false, error: null });
      })
      .catch((error: unknown) => {
        if (abortController.signal.aborted) {
          return;
        }

        setState({
          movie: null,
          isLoading: false,
          error:
            error instanceof Error
              ? error.message
              : "Unable to load movie details.",
        });
      });

    return () => {
      abortController.abort();
    };
  }, [movieId]);

  return state;
}
