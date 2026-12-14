import { queries } from "@/features/auth/queries";
import type { QueryClient } from "@tanstack/react-query";
import type { LoaderFunctionArgs } from "react-router";
import { PageKeys, type FiltersFull, type LoaderData } from "./types";
import { parseFilters } from "./utils";
import { queries as movieQueries } from "@/features/movies/queries";
import { queries as locationQueries } from "@/features/locations/queries";
import { queries as FormatQueries } from "@/features/formats/queries";
import { queries as StatsQueries } from "@/features/stats/queries";
import type { Stats } from "@/features/stats/types";

function find<T extends { id: number }>(needle: number, haystack: T[]) {
  const res = haystack.find((hay) => hay.id === needle);
  if (res) return res;
  throw Error("Entity not found in the supplied list.");
}

export const loader =
  (qc: QueryClient) =>
    async ({ url }: LoaderFunctionArgs) => {
      const page = PageKeys.find((key) =>
        url.pathname.startsWith("/" + key.toLowerCase()),
      );
      const filters = parseFilters(url.searchParams);
      // query lookups
      const userData = await Promise.all([
        qc.query(movieQueries.all),
        qc.query(locationQueries.all),
        qc.query(FormatQueries.all),
      ]);
      // load stats with ids
      const stats: Stats = await qc.query(StatsQueries.stats(filters.year));

      return {
        filters: {
          year: filters.year,
          movie: filters.movie
            ? userData[0].find((m) => m.id === filters.movie)
            : undefined,
          location: filters.location
            ? userData[1].find((l) => l.id === filters.location)
            : undefined,
          format: filters.format
            ? userData[2].find((f) => f.id === filters.format)
            : undefined,
        } satisfies FiltersFull,
        user: await qc.query(queries.user),
        userData,
        statsFull: {
          ...stats,
          most_watched_movies: stats.most_watched_movies.map(([id, times]) => [
            find(id, userData[0]),
            times,
          ]),
          most_visited_locations: stats.most_visited_locations.map(
            ([id, times]) => [find(id, userData[1]), times],
          ),
          most_experienced_formats: stats.most_experienced_formats.map(
            ([id, times]) => [find(id, userData[2]), times],
          ),
        },
        activePage: page,
      } satisfies LoaderData;
    };
