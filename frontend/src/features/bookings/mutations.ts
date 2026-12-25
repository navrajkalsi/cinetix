import { mutationOptions } from "@tanstack/react-query";
import type { BookingCreate } from "./types";
import { api } from "./api";

export const mutations = {
  create: mutationOptions({
    mutationKey: ["bookings", "create"] as const,
    mutationFn: async (booking: BookingCreate) => api.add(booking),
  }),
};
