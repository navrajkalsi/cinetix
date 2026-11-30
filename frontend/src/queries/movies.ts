import { moviesAPI } from "@/api/movies";
import { queryOptions } from "@tanstack/react-query";

export const moviesQueries = {
  base: () => ["movies"] as const,

  all: () =>
    queryOptions({
      queryKey: [...moviesQueries.base()] as const,
      queryFn: ({ signal }) => moviesAPI.getMovies(signal),
      staleTime: Infinity,
      gcTime: Infinity,
    }),

  one: (id: number) =>
    queryOptions({
      queryKey: [...moviesQueries.base(), id] as const,
      queryFn: ({ signal }) => moviesAPI.getMovie(id, signal),
      staleTime: Infinity,
      gcTime: Infinity,
    }),

  matches: (searchTerm: string) =>
    queryOptions({
      queryKey: [...moviesQueries.base(), searchTerm] as const,
      queryFn: ({ signal }) => moviesAPI.getMovieMatches(searchTerm, signal),
      staleTime: Infinity,
      gcTime: Infinity,
    }),

  posters: () =>
    queryOptions({
      queryKey: [...moviesQueries.base(), "posters"] as const,
      queryFn: ({ signal }) => moviesAPI.getPosters(signal),
      staleTime: Infinity,
      gcTime: Infinity,
    }),
};
