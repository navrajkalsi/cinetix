import fetchAPI from "@/lib/api";
import type { Movie, MovieCreate } from "./types";

export const api = {
  getAll: async (signal?: AbortSignal) =>
    await fetchAPI<Movie[]>("/movies/", { signal }),
  add: async (movie: MovieCreate, signal?: AbortSignal) =>
    await fetchAPI<Movie>("/movies/", {
      method: "POST",
      body: JSON.stringify(movie),
      signal,
    }),
  search: async (query: string, signal?: AbortSignal) => {
    const params = new URLSearchParams({ search_term: query });
    return await fetchAPI<MovieCreate[]>("/movies/search?" + params, {
      signal,
    });
  },
};
