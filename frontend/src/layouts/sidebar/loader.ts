import { queries } from "@/features/auth/queries";
import type { QueryClient } from "@tanstack/react-query";
import type { LoaderFunctionArgs } from "react-router";
import { PageKeys, type LoaderData } from "./types";
import { parseFilters } from "./utils";
import { queries as movieQueries } from "@/features/movies/queries";
import { queries as locationQueries } from "@/features/locations/queries";
import { queries as FormatQueries } from "@/features/formats/queries";

export const loader =
  (qc: QueryClient) =>
    async ({ url }: LoaderFunctionArgs) => {
      console.log("hi");
      const page = PageKeys.find((key) =>
        url.pathname.startsWith("/" + key.toLowerCase()),
      );

      return {
        filters: parseFilters(url.searchParams),
        user: await qc.query(queries.user),
        userData: await Promise.all([
          qc.query(movieQueries.all),
          qc.query(locationQueries.all),
          qc.query(FormatQueries.all),
        ]),
        activePage: page,
        defaultOpen: page ? page === "Bookings" : false,
      } satisfies LoaderData;
    };
