import { Outlet, useLoaderData } from "react-router";
import type { LoaderData } from "./types";
import Cinetix from "@/components/Cinetix";
import PosterHall from "./components/PosterHall";

export default function PosterHallLayout() {
  const data: LoaderData = useLoaderData();

  return (
    <div className="relative size-full max-w-full max-h-full flex flex-col items-center justify-between overflow-hidden">
      <Cinetix className="m-10" />
      <Outlet />
      <PosterHall {...data} />
      <Cinetix className="m-10 opacity-0 pointer-events-none" />
    </div>
  );
}
