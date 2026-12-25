import { mutationOptions } from "@tanstack/react-query";
import type { MovieCreate } from "./types";
import { api } from "./api";

export const mutations = {
  create: mutationOptions({
    mutationKey: ["movies", "create"] as const,
    mutationFn: async (movie: MovieCreate) => api.add(movie),
  }),
};
