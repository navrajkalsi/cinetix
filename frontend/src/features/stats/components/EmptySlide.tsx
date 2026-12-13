import Bold from "@/components/Bold";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { FaceSlightlyFrowningIcon } from "lucide-react";
import type { Stats } from "../types";

export default function EmptySlide({ year }: Pick<Stats, "year">) {
  return (
    <Empty className="size-1/2 m-auto flex-initial bg-background/80">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FaceSlightlyFrowningIcon />
        </EmptyMedia>

        <EmptyTitle>Nothing to see here!</EmptyTitle>

        <EmptyDescription>
          <div>
            {year
              ? "You have no bookings for "
              : "You have no bookings added to "}
            <Bold>{year && "Cinetix"}</Bold>
          </div>
        </EmptyDescription>
      </EmptyHeader>

      <EmptyContent>Try changing the year</EmptyContent>
    </Empty>
  );
}
