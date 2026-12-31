import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

// Query options for calling API through react query.
export const queries = {
  // these are irrespective of the logged in user
  all: queryOptions({
    queryKey: ["locations", "all"] as const,
    queryFn: ({ signal }) => api.getAll(signal),
  }),
  search: (query: string) =>
    queryOptions({
      queryKey: ["locations", "search", query] as const,
      queryFn: async ({ signal }) => {
        if (!query) return [];
        return api.search(query, signal);
      },
    }),
};
