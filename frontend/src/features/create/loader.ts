import type { QueryClient } from "@tanstack/react-query";
import type { LoaderFunctionArgs } from "react-router";

export const loader =
  (qc: QueryClient) =>
    async ({ url }: LoaderFunctionArgs) => { };
