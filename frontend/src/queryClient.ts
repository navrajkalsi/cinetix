import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { QueryClient } from "@tanstack/react-query";

// TODO add cache invalidation for bookings
export const queryClient = new QueryClient({
  defaultOptions: { queries: { gcTime: Infinity, staleTime: Infinity } },
});

export const persister = createAsyncStoragePersister({
  storage: window.localStorage,
  key: "cinetix",
});
