import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { useMemo, useState } from "react";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import { cn } from "cn";
import type { Movie } from "@/features/movies/types";
import type { Location } from "@/features/locations/types";

type Entity = Movie | Location;

interface Props<E extends Entity> {
  type: "Movie" | "Location";
  // selected value
  value?: E;
  // all possible values
  list: E[];
  onValueChange: (value?: E) => void;
}

export default function ComboboxFilter<E extends Entity>({
  type,
  value,
  list,
  onValueChange,
}: Props<E>) {
  // trimmed query in inputhandler
  const [query, setQuery] = useState("");
  const queryLower = query.toLowerCase().trim();

  // memoized filtered items, at most 5 items
  const filtered = useMemo(
    () =>
      list.filter((m) => m.name.toLowerCase().includes(queryLower)).slice(0, 5),
    [list, queryLower],
  );

  return (
    <Combobox
      itemToStringLabel={(entity: E) => entity.name}
      itemToStringValue={(entity: E) => entity.id.toString()}
      isItemEqualToValue={(i: E, v: E) => i.id === v.id}
      items={filtered}
      filter={null} // filtering is manually handled
      onInputValueChange={setQuery}
      onValueChange={(v) => onValueChange(v ?? undefined)}
      value={value ?? null}
      autoHighlight
    >
      <ComboboxInput placeholder={type} spellCheck={false} showClear />
      <ComboboxContent className="p-1">
        <ComboboxEmpty>No matches found.</ComboboxEmpty>
        <ComboboxList>
          <ComboboxCollection>
            {(item: E) => (
              <ComboboxItem key={item.id} value={item} className="p-2">
                <Item size="sm" className="p-0">
                  <ItemContent
                    className={cn(
                      type === "Movie" &&
                      "flex flex-row items-center justify-between",
                    )}
                  >
                    <ItemTitle>{item.name}</ItemTitle>
                    <ItemDescription className="text-xs">
                      {"address" in item && item.address}
                      {"release_date" in item &&
                        item.release_date !== null &&
                        // show release year if available
                        item.release_date.split("-", 1)[0]}
                    </ItemDescription>
                  </ItemContent>
                </Item>
              </ComboboxItem>
            )}
          </ComboboxCollection>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
