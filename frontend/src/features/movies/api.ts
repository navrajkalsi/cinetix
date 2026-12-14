import fetchAPI from "@/lib/api";
import type { Movie } from "./types";

export const api = {
  getAll: async (signal?: AbortSignal) =>
    await fetchAPI<Movie[]>("/movies/", { signal }),
};
