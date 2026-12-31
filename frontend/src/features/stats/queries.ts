import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

// Query options for calling API through react query.
export const queries = {
  creator: (year?: number) =>
    queryOptions({
      queryKey: ["stats", "creator", year] as const,
      queryFn: ({ signal }) => api.getCreator(year, signal),
    }),
  user: (year?: number) =>
    queryOptions({
      queryKey: ["stats", "user", year] as const,
      queryFn: ({ signal }) => api.getUser(year, signal),
    }),
};
