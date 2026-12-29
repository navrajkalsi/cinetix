import { useEffect, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema, maxSeats, type FormSchema } from "../types";
import type { BookingFull } from "@/features/bookings/types";
import { useMutation } from "@tanstack/react-query";
import { parseTime, showErrorToast } from "@/utils";
import { type Location, type LocationCreate } from "@/features/locations/types";
import { type Movie, type MovieCreate } from "@/features/movies/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { mutations as movieMutations } from "@/features/movies/mutations";
import { mutations as locationMutations } from "@/features/locations/mutations";
import ComboboxInput from "./ComboboxInput";
import type { Format } from "@/features/formats/types";
import FormatSelect from "./FormatSelect";
import DatePicker from "./DatePicker";
import TimeInput from "./TimeInput";
import PriceInput from "./PriceInput";
import BookingIdInput from "./BookingIdInput";
import {
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import SeatInput from "./SeatInput";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface Props {
  onConfirm: (model: BookingFull) => void;
  disable: boolean;
  movies: Movie[];
  locations: Location[];
  formats: Format[];
}

export default function BookingForm({
  onConfirm,
  disable,
  movies,
  locations,
  formats,
}: Props) {
  const [focusLast, setFocusLast] = useState(false); // state to determine when to focus on last seat input
  const [movie, setMovie] = useState<Movie | null>(null);
  const [location, setLocation] = useState<Location | null>(null);
  const [formData, setFormData] = useState<FormSchema | null>(null);

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    disabled: disable,
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "seats",
  });

  const movieMutation = useMutation({
    ...movieMutations.create,
    onSuccess: async (movie, _, __, context) => {
      setMovie(movie);
      context.client.removeQueries({ queryKey: ["movies"] });
    },
    onError: (_e) =>
      showErrorToast("Failed to register the movie. Please try again."),
  });
  const locationMutation = useMutation({
    ...locationMutations.create,
    onSuccess: async (location, _, __, context) => {
      setLocation(location);
      context.client.removeQueries({ queryKey: ["locations"] });
    },
    onError: (_e) =>
      showErrorToast("Failed to register the location. Please try again."),
  });

  // issubmitting is checked as that covers posting movie and location
  const disabled = form.formState.isSubmitting || disable;

  async function onSubmit(data: FormSchema) {
    const movieFound = movies.find(
      (m) => m.external_id === data.movie.external_id,
    );
    const locationFound = locations.find(
      (l) => l.external_id === data.location.external_id,
    );

    if (movieFound) setMovie(movieFound);
    else movieMutation.mutate(data.movie);
    if (locationFound) setLocation(locationFound);
    else locationMutation.mutate(data.location);
    setFormData(data);
  }

  // appends empty seat only if all the seats present pass validation
  async function handleSeatAdd() {
    const valid = await form.trigger("seats");
    if (!valid) return;

    append({ value: "" });
    setFocusLast(true);
  }

  // effect for calling parent function to finish adding booking
  useEffect(() => {
    if (!movie || !location || !formData) return; // movie or location setting failed

    setFormData(null);

    onConfirm({
      id: 0, // temp
      external_id: formData.id ?? null,
      date: formData.date,
      time: formData.time ? parseTime(formData.time + ":00") : null,
      seats: formData.seats?.map((s) => s.value) ?? [],
      price: formData.price ?? null,
      movie_id: movie.id,
      location_id: location.id,
      format_id: formData.format.id,
      movie,
      location,
      format: formData.format,
      source: "manual",
    } satisfies BookingFull);
  }, [movie, location, formData, onConfirm]);

  // effect for focusing on last seat
  useEffect(() => {
    if (!focusLast) return;

    form.setFocus(`seats.${fields.length - 1}`);
    setFocusLast(false);
  }, [focusLast, fields.length, form]);

  return (
    <Card className="mx-auto w-full max-w-xs max-h-3/4 overflow-y-auto shadow-black z-10">
      <CardHeader>
        <CardTitle>Create a new Booking</CardTitle>
        <CardDescription>
          with saved or new movies and locations.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          id="booking-form"
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-2 gap-5 h-fit"
        >
          <Controller
            name="movie"
            control={form.control}
            render={({ field, fieldState }) => (
              <ComboboxInput
                entity="movie"
                {...field}
                list={movies as MovieCreate[]}
                fieldState={fieldState}
              />
            )}
          />

          <Controller
            name="location"
            control={form.control}
            render={({ field, fieldState }) => (
              <ComboboxInput
                entity="location"
                {...field}
                list={locations as LocationCreate[]}
                fieldState={fieldState}
              />
            )}
          />

          <Controller
            name="format"
            control={form.control}
            render={({ field, fieldState }) => (
              <FormatSelect {...field} list={formats} fieldState={fieldState} />
            )}
          />

          <Controller
            name="date"
            control={form.control}
            render={({ field, fieldState }) => (
              <DatePicker {...field} fieldState={fieldState} />
            )}
          />

          <Controller
            name="time"
            control={form.control}
            render={({ field, fieldState }) => (
              <TimeInput {...field} fieldState={fieldState} />
            )}
          />

          <Controller
            name="price"
            control={form.control}
            render={({ field, fieldState }) => (
              <PriceInput {...field} fieldState={fieldState} />
            )}
          />

          <Controller
            name="id"
            control={form.control}
            render={({ field, fieldState }) => (
              <BookingIdInput {...field} fieldState={fieldState} />
            )}
          />

          <FieldSet className="col-span-full flex flex-col">
            <FieldLegend variant="label">Seats</FieldLegend>
            <FieldDescription className="text-xs">
              Add upto {maxSeats} seats.
            </FieldDescription>

            {fields.length > 0 && (
              <FieldGroup className="grid gap-2.5 grid-cols-2">
                {fields.map((field, index) => (
                  <Controller
                    key={field.id} // must use field.id
                    name={`seats.${index}.value`}
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <SeatInput
                        {...field}
                        onChange={async (v) => {
                          field.onChange(v);
                          await form.trigger("seats"); // validate array for duplicates
                        }}
                        fieldState={fieldState}
                        index={index}
                        remove={remove}
                      />
                    )}
                  />
                ))}
              </FieldGroup>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={() => handleSeatAdd()}
              disabled={disabled || fields.length >= maxSeats}
              aria-label="Add seat."
              className="self-center"
            >
              Add Seat
            </Button>

            {form.formState.errors.seats?.root && (
              <FieldError errors={[form.formState.errors.seats.root]} />
            )}
          </FieldSet>
        </form>
      </CardContent>

      <CardFooter>
        <Button
          type="submit"
          form="booking-form"
          disabled={disabled}
          className="w-full"
        >
          {disabled && <Spinner data-icon="inline-start" />}
          {disabled ? "Submitting" : "Submit"}
        </Button>
      </CardFooter>
    </Card>
  );
}
