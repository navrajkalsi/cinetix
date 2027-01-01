import ListItem from "@/components/ListItem";
import { useOutletContext } from "react-router";
import { mapsKey, tmdbBaseUrl, tmdbPosterSizes } from "@/constants";
import type { FiltersFull, OutletData } from "@/layouts/sidebar/types";
import Header from "@/components/Header";
import { FilterText } from "@/components/FilterText";

export default function Grid() {
  const { activePage, filters, filtered }: OutletData = useOutletContext();

  return (
    <div className="size-full min-w-0 flex flex-col">
      <Header shadow>{HeaderTitle(activePage, filters, filtered)}</Header>

      <div className="flex-1 min-h-0 overflow-y-auto grid grid-cols-[repeat(auto-fill,minmax(18rem,1fr))] content-start gap-x-10 gap-y-12 p-8">
        {activePage === "movies" &&
          filtered.movies.map((movie, i) => (
            <ListItem key={i} title={movie.name} page={"/movies/" + movie.id}>
              <img
                aria-hidden
                src={tmdbBaseUrl + tmdbPosterSizes[5] + movie.poster_path}
              />
            </ListItem>
          ))}

        {activePage === "locations" &&
          filtered.locations.map((location, i) => (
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

        {activePage === "formats" &&
          filtered.formats.map((format, i) => (
            <ListItem
              key={i}
              title={format.name}
              page={"/formats/" + format.id}
            >
              {format.name
                .toLowerCase()
                .split(" ")
                .map((tag, i) => (
                  <img
                    key={i}
                    aria-hidden
                    src={`/${tag}.svg`}
                    className="w-full max-h-1/4 p-8"
                  />
                ))}
            </ListItem>
          ))}
      </div>
    </div>
  );
}

function HeaderTitle(
  activePage: OutletData["activePage"],
  filters: FiltersFull,
  filtered: OutletData["filtered"],
) {
  let particile;
  let list;

  switch (activePage) {
    case "movies":
      particile = "Seen";
      list = filtered.movies;
      break;
    case "locations":
      particile = "Visited";
      list = filtered.locations;
      break;
    case "formats":
      particile = "Experienced";
      list = filtered.formats;
      break;
    default:
      throw new Error("Invalid page for grid.");
  }

  const multiple = list.length > 1;

  return (
    <>
      {list.length
        ? `${particile} ${list.length} ${multiple ? activePage : activePage.substring(0, activePage.length - 1)}`
        : `No ${activePage} ${particile.toLowerCase()}`}
      {filters.year && <FilterText filter="year" data={filters.year} />}
      {filters.movie && <FilterText filter="movie" data={filters.movie.name} />}
      {filters.location && (
        <FilterText filter="location" data={filters.location.name} />
      )}
      {filters.format && (
        <FilterText filter="format" data={filters.format.name} />
      )}
    </>
  );
}
