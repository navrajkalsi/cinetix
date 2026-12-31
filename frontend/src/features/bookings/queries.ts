import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

export const queries = {
  creator: queryOptions({
    queryKey: ["bookings", "creator"] as const,
    queryFn: ({ signal }) => api.getCreator(signal),
  }),
  user: queryOptions({
    queryKey: ["bookings", "user"] as const,
    queryFn: ({ signal }) => api.getUser(signal),
  }),
};
