import { queryOptions } from "@tanstack/react-query";
import { api } from "./api";

export const queries = {
  all: queryOptions({
    queryKey: ["bookings", "all"] as const,
    queryFn: ({ signal }) => api.getAll(signal),
  }),
  one: (id: number) =>
    queryOptions({
      queryKey: ["bookings", id] as const,
      queryFn: async ({ client }) => {
        const list = await client.query(queries.all);
        const ret = list.find((booking) => booking.id === id);
        if (ret) return ret;
        console.log("booking id not found");
        throw Error("Not Found");
      },
      retry: false,
    }),
  years: queryOptions({
    queryKey: ["bookings", "years"] as const,
    queryFn: ({ signal }) => api.getYears(signal),
  }),
};
