import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Props } from "./types";
import EmptySlide from "./components/EmptySlide";
import OverviewSlide from "./components/OverviewSlide";
import MoviesSlide from "./components/MoviesSlide";
import LocationsSlide from "./components/LocationsSlide";
import formatsSlide from "./components/FormatsSlide";

export default function Stats({ stats }: Props) {
  if (stats.bookings === 0) return <EmptySlide year={stats.year} />;

  const slides = [OverviewSlide, MoviesSlide, LocationsSlide, formatsSlide];

  return (
    <Carousel opts={{ loop: true }} className="size-full">
      <CarouselContent className="size-full">
        {slides.map((Slide, i) => (
          <CarouselItem className="size-full" key={i}>
            <Slide stats={stats} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious size="icon-lg" variant="secondary" />
      <CarouselNext size="icon-lg" variant="secondary" />
    </Carousel>
  );
}
