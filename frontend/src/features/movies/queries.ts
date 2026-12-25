import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

// Query options for calling API through react query.
export const queries = {
  all: queryOptions({
    queryKey: ["movies", "all"] as const,
    queryFn: ({ signal }) => api.getAll(signal),
  }),
  one: (id: number) =>
    queryOptions({
      queryKey: ["movies", id] as const,
      queryFn: async ({ client }) => {
        const list = await client.query(queries.all);
        const ret = list.find((movie) => movie.id === id);
        if (ret) return ret;
        console.log("movie id not found");
        throw Error("Not Found");
      },
      retry: false,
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
