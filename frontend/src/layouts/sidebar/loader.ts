import { queries as authQueries } from "@/features/auth/queries";
import type { QueryClient } from "@tanstack/react-query";
import type { LoaderFunctionArgs } from "react-router";
import { PageKeys, type LoaderData, type OutletData } from "./types";
import {
  applyFilters,
  extendFilters,
  extendStats,
  parseFilters,
} from "./utils";
import { queries as statsQueries } from "@/features/stats/queries";
import { queries } from "./queries";

// This is the most important loader in the project
// parses filters from url
// prepares bookings, extends them to include full lookup models instead of ids.
// parses the raw date and time strings
// filters the bookings based on the current page.
export const loader =
  (qc: QueryClient) =>
    async ({ url }: LoaderFunctionArgs) => {
      let pathname = trimSlash(url.pathname);

      const creator = pathname.startsWith("creator");
      if (creator) pathname = trimSlash(pathname.substring("creator".length));

      const page = PageKeys.find((key) => pathname.startsWith(key));
      if (!page) throw new Error("Unknown route. Logic Error.");

      const primary = !trimSlash(pathname.substring(page.length)).length; // is the `page` the last child path

      // bare models with ids
      const filtersBare = parseFilters(url.searchParams);
      const statsBare = await (creator
        ? qc.query(statsQueries.creator(filtersBare.year))
        : qc.query(statsQueries.user(filtersBare.year)));

      const unfiltered = await qc.query(queries.unfiltered(creator));
      const filters = extendFilters(filtersBare, unfiltered);

      return {
        user: creator ? null : await qc.query(authQueries.user),
        stats: extendStats(statsBare, unfiltered),
        outletData: {
          filters,
          activePage: page,
          primaryPage: primary,
          unfiltered,
          filtered: applyFilters(unfiltered, filters, page),
        } satisfies OutletData,
      } satisfies LoaderData;
    };

function trimSlash(s: string) {
  while (s.charAt(0) === "/") s = s.substring(1);
  while (s.charAt(s.length - 1) === "/") s = s.substring(0, s.length - 1);
  return s;
}
