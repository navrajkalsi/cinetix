import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

// Query options for calling API through react query.
export const queries = {
  stats: (year?: number) =>
    queryOptions({
      queryKey: ["stats", year] as const,
      queryFn: ({ signal }) => api.getStats(year, signal),
    }),
};
