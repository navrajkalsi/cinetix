import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { tmdbBaseUrl, tmdbPosterSizes } from "@/constants";
import type { Props } from "../types";
import RankCard from "./RankCard";

// Uses 500 width for movie posters.
export default function MoviesSlide({ stats }: Props) {
  if (stats.most_watched_movies.length === 0) return <></>;

  return (
    <Card className="size-full max-h-full">
      <CardHeader>
        <CardTitle className="text-xl text-center">
          Most watched movies
        </CardTitle>
      </CardHeader>

      <CardContent className="flex size-full max-h-full justify-evenly items-center gap-5 my-auto">
        {stats.most_watched_movies.map(([movie, times], index) => (
          <RankCard
            title={movie.name}
            rank={++index}
            times={times}
            participle="Seen"
            key={index}
          >
            <img
              src={tmdbBaseUrl + tmdbPosterSizes[4] + movie.poster_path}
              aria-hidden
              className="size-full object-cover object-center"
            />
          </RankCard>
        ))}
      </CardContent>
    </Card>
  );
}
