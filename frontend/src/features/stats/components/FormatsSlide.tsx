import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Props } from "../types";
import RankCard from "./RankCard";

export default function formatsSlide({ stats }: Props) {
  if (stats.most_experienced_formats.length == 0) return <></>;

  return (
    <Card className="size-full">
      <CardHeader>
        <CardTitle className="text-xl text-center">
          Most experienced formats
        </CardTitle>
      </CardHeader>

      <CardContent className="flex size-full justify-evenly items-center gap-5 my-auto">
        {stats.most_experienced_formats.map(([format, times], index) => (
          <RankCard
            title={format.name}
            rank={++index}
            times={times}
            participle="Experienced"
            key={index}
          >
            {format.name
              .toLowerCase()
              .split(" ")
              .map((tag, i) => (
                <img
                  key={i}
                  src={`/${tag}.svg`}
                  aria-hidden
                  className="w-full max-h-1/4 p-4"
                />
              ))}
          </RankCard>
        ))}
      </CardContent>
    </Card>
  );
}
