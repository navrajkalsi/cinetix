import ListItem from "@/components/ListItem";
import { useOutletContext } from "react-router";
import { mapsKey, tmdbBaseUrl, tmdbPosterSizes } from "@/constants";
import type { FilteredData } from "@/layouts/sidebar/types";

export default function Grid() {
  const { activePage, movies, locations, formats }: FilteredData =
    useOutletContext();

  return (
    <div className="grid grid-cols-4 size-full max-w-full max-h-full overflow-auto gap-12 p-8 pt-16">
      {activePage === "Movies" &&
        movies.map((movie, i) => (
          <ListItem key={i} title={movie.name} page={"/movies/" + movie.id}>
            <img
              aria-hidden
              src={tmdbBaseUrl + tmdbPosterSizes[5] + movie.poster_path}
            />
          </ListItem>
        ))}

      {activePage === "Locations" &&
        locations.map((location, i) => (
          <ListItem
            key={i}
            title={location.name}
            page={"/locations/" + location.id}
          >
            <iframe
              loading="lazy"
              className="size-full"
              src={`https://www.google.com/maps/embed/v1/place?q=place_id:${location.external_id}&key=${mapsKey}`}
            />
          </ListItem>
        ))}

      {activePage === "Formats" &&
        formats.map((format, i) => (
          <ListItem key={i} title={format.name} page={"/formats/" + format.id}>
            {format.name
              .toLowerCase()
              .split(" ")
              .map((tag, i) => (
                <img
                  key={i}
                  aria-hidden
                  src={`${tag}.svg`}
                  className="w-full max-h-1/4 p-8"
                />
              ))}
          </ListItem>
        ))}
    </div>
  );
}
