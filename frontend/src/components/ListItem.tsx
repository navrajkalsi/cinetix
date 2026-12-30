import type { ReactNode } from "react";
import { Link } from "react-router";

interface Props {
  title: string;
  page: string;
  children?: ReactNode;
}

export default function ListItem({ title, page, children }: Props) {
  return (
    <Link
      className="group block h-fit rounded-5xl focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-8"
      to={page}
    >
      <div className="flex flex-col items-center gap-4 cursor-pointer motion-safe:duration-300 motion-safe:group-hover:-translate-y-2">
        <div className="rounded-5xl overflow-hidden aspect-2/3 w-full h-auto bg-background/70 shadow-list-item pointer-events-none flex flex-col justify-center items-center">
          {children}
        </div>
        <span className="font-heading font-semibold text-lg text-center text-balance line-clamp-2">
          {title}
        </span>
        <span
          aria-hidden
          className="h-1 w-0 -mt-2 rounded-full bg-accent duration-300 group-hover:w-12 group-focus-visible:w-12"
        />
      </div>
    </Link>
  );
}
