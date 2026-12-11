import fetchAPI from "@/lib/api";

export const api = {
  getPosters: (signal?: AbortSignal) =>
    fetchAPI<string[]>("/movies/posters", { signal }),
};
