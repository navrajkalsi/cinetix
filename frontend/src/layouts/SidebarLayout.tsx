import api from "@/api/api";
import Backdrop from "@/components/Backdrop";
import FiltersSidebar from "@/components/FiltersSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import type { User } from "@/models/users";
import { QueryClient, queryOptions } from "@tanstack/react-query";
import { Outlet, useLoaderData, type LoaderFunctionArgs } from "react-router";

const query = queryOptions({
  queryKey: ["me"] as const,
  queryFn: async ({ signal }): Promise<User> => {
    const res = await api("/auth/me", { signal });
    if (!res.ok) {
      throw new Error(`Failed to fetch user: ${res.statusText}`);
    }
    return await res.json();
  },
  staleTime: Infinity,
  gcTime: Infinity,
});

interface LoaderData {
  // Open sidebar
  defaultOpen: boolean;
  // Parent Page
  current?: "Bookings" | "Movies" | "Locations" | "Formats";
  // Signed in user
  user: User;
}

// only resolves when the user is authenticated with a valid session from the server
export const loader =
  (queryClient: QueryClient) =>
    async ({ url }: LoaderFunctionArgs) => {
      const cached = queryClient.getQueryData(query.queryKey);

      return {
        defaultOpen: url.pathname.startsWith("/bookings"),
        current:
          (url.pathname.startsWith("/bookings") && "Bookings") ||
          (url.pathname.startsWith("/movies") && "Movies") ||
          (url.pathname.startsWith("/locations") && "Locations") ||
          (url.pathname.startsWith("/formats") && "Formats") ||
          undefined,
        user: cached ?? (await queryClient.query(query)),
      } as LoaderData;
    };

export default function SidebarLayout() {
  const { defaultOpen, current, user }: LoaderData = useLoaderData();

  // remount the sidebar to collapse it when visiting other pages
  return (
    <div className="size-full max-w-full max-h-full flex">
      <SidebarProvider defaultOpen={defaultOpen}>
        <FiltersSidebar current={current} user={user} />
        <Outlet />
        <Backdrop />
      </SidebarProvider>
    </div>
  );
}
