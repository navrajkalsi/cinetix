import fetchAPI from "@/lib/api";

export const api = {
  getPosters: async (signal?: AbortSignal) =>
    await fetchAPI<string[]>("/movies/posters", { signal }),
};
