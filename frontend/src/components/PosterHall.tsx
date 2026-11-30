import { Marquee } from "./ui/marquee";
import { useEffect, useMemo, useState } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";
import { Toggle } from "./ui/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { showErrorToast, shuffle } from "@/utils";
import { useQuery } from "@tanstack/react-query";
import { moviesQueries } from "@/queries/movies";

const postersPerColumn = 5;

interface Props {
  autoScroll?: boolean;
}

// A netflix style movie posters scrolling vertically for background
// Scrolling can be stopped with props
export default function PosterHall({ autoScroll = true }: Props) {
  // no need to worry about isFetching here
  const { isPending, data, error } = useQuery(moviesQueries.posters());
  const [paused, setPaused] = useState(!autoScroll);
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

  if (error) showErrorToast(error.message);

  // null filled grid on loading/error
  const columns = useMemo(() => {
    const paths = isPending || error ? [] : data;

    return shuffle(
      Array.from({ length: columnCount }, (_, i) =>
        Array.from({ length: postersPerColumn }, (_, j) =>
          paths.length
            ? paths[(i * postersPerColumn + j) % paths.length]
            : null,
        ),
      ),
    );
  }, [columnCount, isPending, error, data]);

  return (
    <div className="fixed flex size-full top-0 left-0 items-center justify-center overflow-hidden bg-background">
      {columns.map((column, i) => (
        <Marquee
          vertical
          reverse={i % 2 === 0}
          key={i}
          className="[--duration:250s] w-full"
          paused={paused}
        >
          {column.map((path, j) => (
            <PosterCard key={(path ? path : "") + j} posterPath={path} />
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

// returns 2/3 aspect ratio card
// fetches 342px wide version of posters
function PosterCard({ posterPath }: { posterPath: string | null }) {
  const [error, setError] = useState(posterPath === null || posterPath === "");

  return (
    <div
      className="aspect-2/3 w-full h-auto overflow-hidden rounded-xl opacity-20 hover:opacity-50 duration-300 ease-in-out
        bg-gray-950/1 hover:bg-gray-950/5
        dark:bg-gray-50/10 dark:hover:bg-gray-50/15
    "
    >
      {
        // only show the image on no error
        !error && (
          <img
            aria-hidden
            className="w-full h-full object-cover pointer-events-none select-none"
            src={`https://image.tmdb.org/t/p/w342${posterPath}`}
            loading="lazy"
            decoding="async"
            onError={() => setError(true)}
          />
        )
      }
    </div>
  );
}
