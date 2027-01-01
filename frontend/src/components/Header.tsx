import type { ReactNode } from "react";
import Cinetix from "./Cinetix";
import { cn } from "cn";

interface Props {
  animate?: boolean;
  shadow?: boolean;
  children: ReactNode;
}

export default function Header({
  animate = false,
  shadow = false,
  children,
}: Props) {
  return (
    <div
      className={cn(
        "font-heading p-8 text-xl flex justify-between items-center z-10",
        shadow && "bg-background shadow-header",
      )}
    >
      <span className="mx-4 relative top-1.5 ">{children}</span>
      <Cinetix animate={animate} />
    </div>
  );
}
