import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

// Query options for calling API through react query.
export const queries = {
  all: queryOptions({
    queryKey: ["locations", "all"] as const,
    queryFn: ({ signal }) => api.getAll(signal),
  }),
  one: (id: number) =>
    queryOptions({
      queryKey: ["locations", id] as const,
      queryFn: ({ signal }) => api.getOne(id, signal),
    }),
};
