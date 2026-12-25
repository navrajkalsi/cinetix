import { Outlet, useLoaderData } from "react-router";
import type { LoaderData } from "./types";
import Cinetix from "@/components/Cinetix";
import PosterHall from "./components/PosterHall";

export default function PosterHallLayout() {
  const data: LoaderData = useLoaderData();

  return (
    <div className="relative top-0 left-0 size-full max-w-full max-h-full flex flex-col justify-center items-center">
      <Cinetix />
      <Outlet />
      <PosterHall {...data} />
    </div>
  );
}
