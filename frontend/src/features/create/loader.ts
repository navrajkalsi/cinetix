import type { QueryClient } from "@tanstack/react-query";
import type { LoaderData } from "./types";
import { queries as movieQueries } from "../movies/queries";
import { queries as locationQueries } from "../locations/queries";
import { queries as formatQueries } from "../formats/queries";

export const loader = (qc: QueryClient) => async () => {
  const data = await Promise.all([
    qc.query(movieQueries.all),
    qc.query(locationQueries.all),
    qc.query(formatQueries.all),
  ]);
  return {
    movies: data[0],
    locations: data[1],
    formats: data[2],
  } satisfies LoaderData;
};
