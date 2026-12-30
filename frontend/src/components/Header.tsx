import type { ReactNode } from "react";
import Cinetix from "./Cinetix";

interface Props {
  children: ReactNode;
}

export default function Header({ children }: Props) {
  return (
    <div className="font-heading m-8 text-xl flex justify-between items-center">
      <span className="mx-4 relative top-1.5 ">{children}</span>
      <Cinetix />
    </div>
  );
}
