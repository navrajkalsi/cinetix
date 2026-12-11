import { tmdbBaseUrl, tmdbPosterSizes } from "@/constants";
import { useState } from "react";

interface Props {
  posterPath?: string;
}

// Returns a 2/3 aspect ratio card.
// Uses 342px wide version of the posters.
export default function PosterCard({ posterPath }: Props) {
  const [error, setError] = useState(!posterPath || posterPath === "");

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
            src={tmdbBaseUrl + tmdbPosterSizes[3] + posterPath}
            loading="lazy"
            decoding="async"
            onError={() => setError(true)}
          />
        )
      }
    </div>
  );
}
