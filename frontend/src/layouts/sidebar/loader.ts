import { queries } from "@/features/auth/queries";
import type { QueryClient } from "@tanstack/react-query";
import type { LoaderFunctionArgs } from "react-router";
import { PageKeys, type LoaderData } from "./types";
import { parseFilters } from "./utils";
import { queries as movieQueries } from "@/features/movies/queries";
import { queries as locationQueries } from "@/features/locations/queries";
import { queries as FormatQueries } from "@/features/formats/queries";
import { queries as StatsQueries } from "@/features/stats/queries";

export const loader =
  (qc: QueryClient) =>
    async ({ url }: LoaderFunctionArgs) => {
      const page = PageKeys.find((key) =>
        url.pathname.startsWith("/" + key.toLowerCase()),
      );
      const filters = parseFilters(url.searchParams);

      return {
        filters,
        user: await qc.query(queries.user),
        userData: await Promise.all([
          qc.query(movieQueries.all),
          qc.query(locationQueries.all),
          qc.query(FormatQueries.all),
        ]),
        stats: await qc.query(StatsQueries.stats(filters.year)),
        activePage: page,
      } satisfies LoaderData;
    };
