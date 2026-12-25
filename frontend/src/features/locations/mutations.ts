import { mutationOptions } from "@tanstack/react-query";
import { api } from "./api";
import type { LocationCreate } from "./types";

export const mutations = {
  create: mutationOptions({
    mutationKey: ["locations", "create"] as const,
    mutationFn: async (location: LocationCreate) => api.add(location),
  }),
};
