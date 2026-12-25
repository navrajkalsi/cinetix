import fetchAPI from "@/lib/api";
import type { Location, LocationCreate } from "./types";

export const api = {
  getAll: async (signal?: AbortSignal) =>
    await fetchAPI<Location[]>("/locations/", { signal }),
  add: async (location: LocationCreate, signal?: AbortSignal) =>
    await fetchAPI<Location>("/locations/", {
      method: "POST",
      body: JSON.stringify(location),
      signal,
    }),
  search: async (query: string, signal?: AbortSignal) => {
    const params = new URLSearchParams({ search_term: query });
    return await fetchAPI<LocationCreate[]>("/locations/search?" + params, {
      signal,
    });
  },
};
