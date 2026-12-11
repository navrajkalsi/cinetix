import type { QueryClient } from "@tanstack/react-query";
import { queries } from "./queries";
import type { LoaderData } from "./types";

export const loader = (qc: QueryClient) => async (): Promise<LoaderData> => {
  return {
    posters: await qc.query(queries.posters),
  } satisfies LoaderData;
};
