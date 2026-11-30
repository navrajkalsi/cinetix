import PosterHall from "@/components/PosterHall";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function PosterHallLayout({ children }: Props) {
  return (
    <div className="size-full flex justify-center items-center">
      <PosterHall />
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </div>
  );
}
