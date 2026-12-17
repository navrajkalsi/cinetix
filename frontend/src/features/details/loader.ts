import type { LoaderFunctionArgs } from "react-router";
import type { LoaderData } from "./types";

export const loader = async ({ params }: LoaderFunctionArgs) => {
  const id = params.id;

  if (!id) throw new Response("No id found", { status: 404 });
  if (!/^\d+$/.test(id)) throw new Response("Invalid id", { status: 404 });

  return { id: Number(id) } satisfies LoaderData;
};
