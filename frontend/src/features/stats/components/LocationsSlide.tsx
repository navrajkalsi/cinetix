import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mapsKey } from "@/constants";
import type { Props } from "../types";
import RankCard from "./RankCard";

export default function LocationsSlide({ stats }: Props) {
  if (stats.most_visited_locations.length === 0) return <></>;

  return (
    <Card className="size-full">
      <CardHeader>
        <CardTitle className="text-xl text-center">
          Most visited locations
        </CardTitle>
      </CardHeader>

      <CardContent className="flex size-full justify-evenly items-center gap-5 my-auto">
        {stats.most_visited_locations.map(([location, times], index) => (
          <RankCard
            title={location.name}
            rank={++index}
            times={times}
            participle="Visited"
            key={index}
          >
            <iframe
              loading="lazy"
              className="size-full"
              src={`https://www.google.com/maps/embed/v1/place?q=place_id:${location.external_id}&key=${mapsKey}`}
            />
          </RankCard>
        ))}
      </CardContent>
    </Card>
  );
}
