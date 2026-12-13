import type { ReactNode } from "react";

interface Props {
  children?: ReactNode;
}

export default function Bold({ children }: Props) {
  return <span className="font-bold text-accent">{children}</span>;
}
