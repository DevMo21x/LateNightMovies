import { useEffect, useState } from "react";
import { fetchMovies } from "../services/movieApi";
import type { MovieListItem } from "../types/movie";

type MoviesState = {
  movies: MovieListItem[];
  isLoading: boolean;
  error: string | null;
};

const initialState: MoviesState = {
  movies: [],
  isLoading: true,
  error: null,
};

export function useMovies() {
  const [state, setState] = useState<MoviesState>(initialState);

  useEffect(() => {
    const abortController = new AbortController();

    fetchMovies(abortController.signal)
      .then((movies) => {
        setState({ movies, isLoading: false, error: null });
      })
      .catch((error: unknown) => {
        if (abortController.signal.aborted) {
          return;
        }

        setState({
          movies: [],
          isLoading: false,
          error:
            error instanceof Error ? error.message : "Unable to load movies.",
        });
      });

    return () => {
      abortController.abort();
    };
  }, []);

  return state;
}
