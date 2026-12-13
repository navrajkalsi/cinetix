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

type Props =
  | {
    // type of combobox filter
    type: "Movie";
    // selected value
    value?: Movie;
    // all possible values
    list: Movie[];
    onValueChange: (value?: Movie) => void;
  }
  | {
    type: "Location";
    value?: Location;
    list: Location[];
    onValueChange: (value?: Location) => void;
  };

type Entity = Exclude<Props["value"], undefined>;

export default function ComboboxFilter({
  type,
  value,
  list,
  onValueChange,
}: Props) {
  // trimmed query in inputhandler
  const [query, setQuery] = useState("");
  const queryLower = query.toLowerCase();

  // memoized filtered items, at most 5 items
  const filtered = useMemo(
    () =>
      list.filter((m) => m.name.toLowerCase().includes(queryLower)).slice(0, 5),
    [list, queryLower],
  );

  return (
    <Combobox
      id={type.toLowerCase() + "-combobox"}
      itemToStringLabel={(entity: Entity) => entity.name}
      itemToStringValue={(entity: Entity) => entity.id.toString()}
      isItemEqualToValue={(i: Entity, v: Entity) => i.id === v.id}
      items={filtered}
      filter={undefined} // filtering is manually handled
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
            {(item: Entity) => (
              <ComboboxItem key={item.external_id} value={item} className="p-2">
                <Item size="sm" className="p-0">
                  <ItemContent
                    className={cn(
                      type === "Movie" &&
                      "flex flex-row items-center justify-between",
                    )}
                  >
                    <ItemTitle>{item.name}</ItemTitle>
                    <ItemDescription className="text-xs">
                      {type === "Location" && item.address}
                      {type === "Movie" &&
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
