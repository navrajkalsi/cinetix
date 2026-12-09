import { authAPI } from "@/api/auth";
import { queryOptions } from "@tanstack/react-query";

export const authQueries = {
  me: () =>
    queryOptions({
      queryKey: ["me"] as const,
      queryFn: ({ signal }) => authAPI.me(signal),
      staleTime: Infinity,
      gcTime: Infinity,
    }),
};
