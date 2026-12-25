import { Marquee } from "@/components/ui/marquee";
import { useEffect, useMemo, useState } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { shuffle } from "@/utils";
import PosterCard from "./PosterCard";
import type { LoaderData } from "../types";

const postersPerColumn = 5;

// A Netflix style movie posters scrolling vertically for background.
// Scrolling controls are also rendered.
export default function PosterHall({ posters }: LoaderData) {
  const [paused, setPaused] = useState(false); // scroll by default
  const [portrait, setPortrait] = useState(
    window.innerWidth < window.innerHeight,
  );

  useEffect(() => {
    const onResize = () => setPortrait(window.innerWidth < window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // show less columns in portrait orientation
  const columnCount = portrait ? 4 : 6;

  const columns = useMemo(() => {
    return shuffle(
      Array.from({ length: columnCount }, (_, i) =>
        Array.from({ length: postersPerColumn }, (_, j) =>
          posters.length
            ? posters[(i * postersPerColumn + j) % posters.length]
            : undefined,
        ),
      ),
    );
  }, [columnCount, posters]);

  return (
    <div className="absolute flex size-full top-0 left-0 items-center justify-center overflow-hidden bg-background">
      {columns.map((column, i) => (
        <Marquee
          vertical
          reverse={i % 2 === 0}
          key={i}
          className="[--duration:250s] w-full"
          paused={paused}
        >
          {column.map((path, j) => (
            <PosterCard key={(path ?? "") + j} posterPath={path} />
          ))}
        </Marquee>
      ))}
      <div className="from-background pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b"></div>
      <div className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t"></div>

      <Tooltip>
        <TooltipTrigger
          render={
            <Toggle
              className="absolute bottom-2.5 right-2.5"
              aria-label="Toggle Background Motion"
              onClick={() => setPaused(!paused)}
              size="lg"
              variant="outline"
            >
              {paused ? <PlayIcon /> : <PauseIcon />}
            </Toggle>
          }
        />
        <TooltipContent side="left">
          <span>Toggle background motion.</span>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
