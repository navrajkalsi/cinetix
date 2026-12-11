import fetchAPI from "@/lib/api";
import type { Movie } from "./types";

export const api = {
  getAll: (signal?: AbortSignal) => fetchAPI<Movie[]>("/movies/", { signal }),
  getOne: (id: number, signal?: AbortSignal) =>
    fetchAPI<Movie>("/movies/" + id, { signal }),
};
