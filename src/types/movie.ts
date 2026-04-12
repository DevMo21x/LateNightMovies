export type MovieListItem = {
  id: string;
  title: string;
  posterUrl: string | null;
  averageScore: number | null;
  reviewCount: number | null;
  releaseYear: number | null;
  releaseDate: string | null;
  runtime: string | null;
  overview: string | null;
};

export type CriticReview = {
  id: string;
  criticName: string;
  headline: string | null;
  content: string;
  score: number | null;
  publishedAt: string | null;
};

export type MovieDetails = MovieListItem & {
  reviews: CriticReview[];
};
