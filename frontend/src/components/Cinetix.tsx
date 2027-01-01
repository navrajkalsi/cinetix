import { cn } from "@/lib/utils";
import { Link } from "react-router";

interface Props {
  animate?: boolean;
  className?: string;
}

export default function Cinetix({ animate = false, className }: Props) {
  return (
    <Link to="/bookings/" className={className}>
      <span className="font-heading text-5xl font-extrabold relative group z-10">
        Cinetix
        <span className="text-accent ml-0.5">.</span>
        <div
          className={cn(
            "absolute w-full h-1.25 -bottom-2 bg-accent rounded-full duration-300 group-hover:w-0",
            animate && "animate-grow",
          )}
        />
      </span>
    </Link>
  );
}
