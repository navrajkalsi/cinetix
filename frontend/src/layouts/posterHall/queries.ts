import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

export const queries = {
  posters: queryOptions({
    queryKey: ["posters"] as const,
    queryFn: ({ signal }) => api.getPosters(signal),
  }),
};
