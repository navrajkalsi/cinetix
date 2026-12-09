import api from "@/api/api";
import Cinetix from "@/components/Cinetix";
import PosterHall from "@/components/PosterHall";
import { QueryClient, queryOptions } from "@tanstack/react-query";
import { Outlet, useLoaderData } from "react-router";

const query = queryOptions({
  queryKey: ["movies", "posters"] as const,
  queryFn: async ({ signal }): Promise<string[]> => {
    const res = await api("/movies/posters", {
      signal,
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch movie posters: ${res.statusText}`);
    }
    return await res.json();
  },
});

interface LoaderData {
  // Poster URLs
  posters: string[];
}

export const loader = (queryClient: QueryClient) => async () => {
  const cached = queryClient.getQueryData(query.queryKey);
  return {
    posters: cached ?? (await queryClient.query(query)),
  } as LoaderData;
};

export default function PosterHallLayout() {
  const { posters }: LoaderData = useLoaderData();

  return (
    <div className="size-full flex flex-col justify-center items-center">
      <Cinetix />
      <Outlet />
      <PosterHall posters={posters} />
    </div>
  );
}
