import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

// Query options for calling API through react query.
export const queries = {
  // To check authorization, call api.getUser directly to skip cache.
  user: queryOptions({
    queryKey: ["user"] as const,
    queryFn: ({ signal }) => api.getUser(signal),
  }),
};
