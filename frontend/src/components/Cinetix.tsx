import { cn } from "@/lib/utils";

interface Props {
  className?: string;
}

export default function Cinetix({ className }: Props) {
  return (
    <span
      className={cn(
        "font-heading text-5xl font-extrabold relative group z-10",
        className,
      )}
    >
      Cinetix
      <span className="text-accent ml-0.5">.</span>
      <div className="absolute w-full h-1.25 -bottom-2 bg-accent rounded-full duration-300 group-hover:w-0 animate-grow" />
    </span>
  );
}
