import PosterHall from "@/components/PosterHall";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function PosterHallLayout({ children }: Props) {
  return (
    <div className="size-full flex flex-col justify-center items-center">
      <span className="font-heading text-5xl font-extrabold fixed group m-14 z-10 top-0 mx-auto">
        Cinetix
        <span className="text-accent ml-0.5">.</span>
        <div className="absolute w-full h-1.25 -bottom-2 bg-accent rounded-full duration-300 group-hover:w-0 animate-grow" />
      </span>

      {children}

      <PosterHall />
      <ReactQueryDevtools initialIsOpen={false} />
    </div>
  );
}
