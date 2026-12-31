import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

// Query options for calling API through react query.
export const queries = {
  all: queryOptions({
    queryKey: ["movies", "all"] as const,
    queryFn: ({ signal }) => api.getAll(signal),
  }),
  search: (query: string) =>
    queryOptions({
      queryKey: ["movies", "search", query] as const,
      queryFn: async ({ signal }) => {
        if (!query) return [];
        return api.search(query, signal);
      },
    }),
};
