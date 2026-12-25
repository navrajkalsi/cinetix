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
      queryFn: async ({ client }) => {
        const list = await client.query(queries.all);
        const ret = list.find((location) => location.id === id);
        if (ret) return ret;
        console.log("location id not found");
        throw Error("Not Found");
      },
      retry: false,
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
