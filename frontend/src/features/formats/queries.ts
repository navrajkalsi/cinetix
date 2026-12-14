import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

// Query options for calling API through react query.
export const queries = {
  all: queryOptions({
    queryKey: ["formats", "all"] as const,
    queryFn: ({ signal }) => api.getAll(signal),
  }),
  one: (id: number) =>
    queryOptions({
      queryKey: ["formats", id] as const,
      queryFn: async ({ client }) => {
        const list = await client.query(queries.all);
        const ret = list.find((format) => format.id === id);
        if (ret) return ret;
        console.log("format id not found");
        throw Error("Not Found");
      },
      retry: false,
    }),
};
