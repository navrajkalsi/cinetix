import {
  FilterKeys,
  type Filter,
  type FilterData,
  type Filters,
} from "./types";

const yearPattern = /^\d{4}$/; // only 4 digits
const idPattern = /^\d+$/; // at least one digit

const parseYear = (s: string) => (yearPattern.test(s) ? Number(s) : undefined);
const parseId = (s: string) => (idPattern.test(s) ? Number(s) : undefined);

const parsers: Record<Filter, (s: string) => FilterData> = {
  year: parseYear,
  movieId: parseId,
  locationId: parseId,
  formatId: parseId,
};

// Parses all the filters from the provided params.
// Caller may choose to use as many or as little as they want.
export function parseFilters(params: URLSearchParams): Filters {
  let out = {} as Filters;
  FilterKeys.forEach((key) => (out[key] = parsers[key](params.get(key) ?? "")));
  return out;
}
