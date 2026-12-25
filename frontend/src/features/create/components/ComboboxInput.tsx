// oxlint-disable oxc/only-used-in-recursion
import { Fragment, useEffect, useMemo, useState, type Ref } from "react";
import {
  ComboboxConfig,
  type ComboboxGroup,
  type ComboboxState,
  type ComboboxType,
  type Entity,
} from "../types";
import type { ControllerFieldState } from "react-hook-form";
import { capitalize, showErrorToast } from "@/utils";
import { queryClient } from "@/queryClient";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput as ComboboxInputUI,
  ComboboxGroup as ComboboxGroupUI,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/ui/combobox";
import { Spinner } from "@/components/ui/spinner";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import { Button } from "@/components/ui/button";

interface Props<T extends ComboboxType> {
  entity: T;
  onChange: (value?: Entity<T>) => void;
  onBlur: () => void;
  value?: Entity<T>;
  // list of movies or locations in the db
  list: Entity<T>[];
  disabled?: boolean;
  name: string;
  ref: Ref<HTMLInputElement>;
  fieldState: ControllerFieldState;
}

export default function ComboboxInput<T extends ComboboxType>({
  entity,
  onChange,
  onBlur,
  list: database,
  value,
  disabled,
  name,
  ref,
  fieldState,
}: Props<T>) {
  // trimmed query in inputhandler
  const [query, setQuery] = useState("");
  // did the user request external records
  const [extRequested, setExtRequested] = useState(false);
  // external records, null when ext not requested or when results not received yet
  const [external, setExternal] = useState<Entity<T>[] | null>(null);
  // error during external records fetching
  // this is NOT a validation error
  // validation errors are handled by the parent form
  const [error, setError] = useState(false);

  const queryLower = query.toLowerCase();
  // did the user change the value after making a selection
  // only valid when value is defined
  const valueDirty = query !== "" && value && query !== value.name;
  const loading =
    extRequested && external === null && !error && (!value || valueDirty);

  // memoized filtered items, at most 5 items
  const databaseFiltered = useMemo(
    () =>
      database
        .filter((e) => e.name.toLowerCase().includes(queryLower))
        .slice(0, 5) as Entity<T>[],
    [database, queryLower],
  );
  // external is already filtered with search term but may contain duplicates
  const externalFiltered = useMemo(() => {
    if (external === null) return null;

    // unique ids already present, to prevent duplication
    const databaseIds = new Set(databaseFiltered.map((e) => e.external_id));
    return external.filter((e) => !databaseIds.has(e.external_id)).slice(0, 5);
  }, [external, databaseFiltered]);

  function handleInputChange(input: string) {
    const value = input.trim();
    if (query === value) return;

    setQuery(value);
    setExternal(null);
    setError(false);

    // reset extReq on user clearing the input and on error
    if (extRequested && (!value.length || error)) setExtRequested(false);
  }

  const config = ComboboxConfig[entity];
  const queryOptions = config.query(query);

  // use an effect so the request does not pause our rendering
  useEffect(() => {
    if (!extRequested || error || (value && !valueDirty)) return; // only fetch on no error and when no value is selected or if the selected value has been changed.

    // fetch new res
    const timer = setTimeout(async () => {
      try {
        setExternal(await queryClient.query(queryOptions));
      } catch {
        showErrorToast("Failed to get matching results.\nPlease try again.");
        setError(true);
      }
    }, 300);

    return () => {
      queryClient.cancelQueries({ queryKey: queryOptions.queryKey });
      clearTimeout(timer);
    };
  }, [extRequested, error, value, valueDirty, queryOptions]);

  // filtered data
  const data: ComboboxState<T>["data"] = [
    {
      name: config.databaseGroup,
      list: databaseFiltered,
    },
  ];

  // push external records if they have been fetched
  if (externalFiltered !== null) {
    data.push({ name: config.externalGroup, list: externalFiltered });
  }

  // just show db results
  // and ask to load tmdb results
  return (
    <Field data-invalid={fieldState.invalid} className="col-span-full">
      <FieldLabel htmlFor={`${entity}-combobox`}>
        {capitalize(entity)}
        <span className="text-destructive">*</span>
      </FieldLabel>

      <Combobox
        id={`${entity}-combobox`}
        itemToStringLabel={(e: Entity<T>) => e.name}
        itemToStringValue={(e: Entity<T>) => e.external_id.toString()}
        isItemEqualToValue={(i, v) => i.external_id === v.external_id}
        onValueChange={(v) => {
          setExtRequested(false);
          // erase value in form, instead of making it null
          // is returned to this comp via value in the props
          onChange(v ?? undefined); // rhf
        }}
        // if not grouped, the user has not requested data from google yet
        items={externalFiltered === null ? databaseFiltered : data}
        filter={null} // filtering is manually handled
        onInputValueChange={handleInputChange}
        autoHighlight
        disabled={disabled} // from rhf
        value={value ?? null}
        name={name} // from rhf
      >
        <ComboboxInputUI
          placeholder={config.placeholder}
          aria-invalid={fieldState.invalid || (extRequested && error)}
          ref={ref}
          onBlur={onBlur} // from rhf
          disabled={disabled} // from rhf
          name={name} // from rhf
          spellCheck={false}
        />

        <ComboboxContent className="p-1">
          {loading ? (
            <Spinner className="size-4 w-full flex" />
          ) : (
            <>
              <ComboboxEmpty>
                {externalFiltered === null
                  ? "No results found in Cinetix."
                  : "No results found."}
              </ComboboxEmpty>

              <ComboboxList>
                {externalFiltered === null ? (
                  <ComboboxCollection>
                    {(e: Entity<T>) => (
                      <ComboboxItem key={e.external_id} value={e}>
                        <Item size="sm" className="p-0">
                          {isMovieEntity(e) && movieItem(e)}
                          {isLocationEntity(e) && locationItem(e)}
                        </Item>
                      </ComboboxItem>
                    )}
                  </ComboboxCollection>
                ) : (
                  (group: ComboboxGroup<T>, index) => (
                    <Fragment key={index}>
                      <ComboboxGroupUI key={index} items={group.list}>
                        <ComboboxLabel>{group.name}</ComboboxLabel>
                        <ComboboxCollection>
                          {(e: Entity<T>) => (
                            <ComboboxItem key={e.external_id} value={e}>
                              <Item size="sm" className="p-0">
                                {isMovieEntity(e) && movieItem(e)}
                                {isLocationEntity(e) && locationItem(e)}
                              </Item>
                            </ComboboxItem>
                          )}
                        </ComboboxCollection>
                      </ComboboxGroupUI>
                      {databaseFiltered.length > 0 && index === 0 && (
                        <ComboboxSeparator />
                      )}
                    </Fragment>
                  )
                )}
              </ComboboxList>

              {query.length > 0 && !extRequested && (
                // only show the external fetch button when query is no empty
                <div className="w-full flex-col">
                  <ComboboxSeparator />
                  <Button
                    className="w-full whitespace-normal h-fit p-1"
                    onMouseDown={(e) => {
                      e.preventDefault(); // stop blur so that keyboard shortcuts with focus on input
                      setExtRequested(true);
                    }}
                  >
                    Load more results from {config.externalGroup}.
                  </Button>
                </div>
              )}

              {extRequested && error && (
                // this error is just for fetching, not validation
                <div className="w-full flex-col">
                  <ComboboxSeparator />
                  <div className="w-full text-center py-1 text-xs text-destructive">
                    Failed to fetch {config.externalGroup} results.
                  </div>
                  <Button
                    className="w-full whitespace-normal h-fit p-1"
                    onMouseDown={(e) => {
                      e.preventDefault(); // stop blur so that keyboard shortcuts with focus on input
                      setError(false);
                    }}
                  >
                    Try again.
                  </Button>
                </div>
              )}
            </>
          )}
        </ComboboxContent>
      </Combobox>

      {fieldState.error && <FieldError errors={[fieldState.error]} />}
    </Field>
  );
}

function isMovieEntity(
  entity: Entity<ComboboxType>,
): entity is Entity<"movie"> {
  return "release_date" in entity;
}

function isLocationEntity(
  entity: Entity<ComboboxType>,
): entity is Entity<"location"> {
  return "address" in entity;
}

function movieItem(movie: Entity<"movie">) {
  return (
    <ItemContent className="flex flex-row items-center justify-between">
      <ItemTitle>{movie.name}</ItemTitle>
      {movie.release_date && (
        // show release year if available
        <ItemDescription className="text-xs flex-none text-center">
          {movie.release_date.split("-", 1)[0]}
        </ItemDescription>
      )}
    </ItemContent>
  );
}

function locationItem(location: Entity<"location">) {
  return (
    <ItemContent>
      <ItemTitle>{location.name}</ItemTitle>
      <ItemDescription className="text-xs">{location.address}</ItemDescription>
    </ItemContent>
  );
}
