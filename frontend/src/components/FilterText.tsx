import Bold from "./Bold";

interface Props {
  filter: "year" | "yearBooking" | "movie" | "location" | "format";
  data: string | number;
}

const FilterPrefixes: Record<Props["filter"], string> = {
  yearBooking: " for",
  year: " in",
  movie: " for",
  location: " at",
  format: " in",
};

export function FilterText({ filter, data }: Props) {
  return (
    <>
      {FilterPrefixes[filter]} <Bold>{data}</Bold>
    </>
  );
}
