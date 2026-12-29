import { useState } from "react";
import type { FormState, LoaderData } from "./types";
import type { BookingCreate, BookingFull } from "../bookings/types";
import { useMutation } from "@tanstack/react-query";
import { useLoaderData, useNavigate } from "react-router";
import { showErrorToast } from "@/utils";
import { mutations } from "../bookings/mutations";
import BookingForm from "./components/BookingForm";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import BookingCard from "../bookings/components/BookingCard";
import { Button } from "@/components/ui/button";
import { CheckIcon, PenIcon } from "lucide-react";
import BookingShimmer from "./components/BookingShimmer";
import { formatISO } from "date-fns";

export default function Create() {
  const [formState, setFormState] = useState<FormState>({ status: "filling" });
  const loaderData: LoaderData = useLoaderData();
  const navigate = useNavigate();

  console.log(formState);

  const mutation = useMutation({
    ...mutations.create,
    onSuccess: async (booking, _, __, context) => {
      navigate(`/bookings/${booking.id}`);
      context.client.removeQueries({ queryKey: ["bookings"] });
    },
    onError: (_e) => {
      setFormState({ status: "filling" });
      showErrorToast("Failed to register the booking. Please try again.");
    },
  });

  function handleConfirm(model: BookingFull) {
    if (formState.status === "confirming") return; // recalled
    setFormState({ status: "confirming", data: model });
  }

  async function handleSubmit(model: BookingFull) {
    if (formState.status === "submitting") return; // recalled
    const create = {
      ...model,
      date: formatISO(model.date, { representation: "date" }),
      time: model.time
        ? formatISO(model.time, { representation: "time" })
        : null,
    } satisfies BookingCreate;

    console.log("create");
    console.log({ ...create });
    setFormState({ status: "submitting", data: create });
    mutation.mutate(create);
  }

  return (
    <>
      <BookingForm
        onConfirm={handleConfirm}
        disable={formState.status !== "filling"}
        {...loaderData}
      />

      {formState.status === "confirming" && (
        <Dialog
          defaultOpen
          onOpenChange={(open) => {
            if (!open) setFormState({ status: "filling" }); // prevent submitting loop
          }}
        >
          <DialogContent
            className="z-50 h-max max-h-full rounded-10xl w-max flex flex-col items-center"
            showCloseButton={false}
          >
            <DialogHeader className="flex flex-col items-center gap-5">
              <DialogTitle className="text-xl text-center">
                Looking Good?
              </DialogTitle>

              <BookingCard
                booking={formState.data}
                contentVisible={true}
                hoverScale={false}
              />
            </DialogHeader>

            <DialogFooter className="flex flex-row items-center sm:justify-evenly justify-evenly w-full">
              <Button
                size="lg"
                aria-label="Confirm submission."
                onClick={() => handleSubmit(formState.data)}
              >
                Yes
                <CheckIcon data-icon="inline-end" aria-label="Submit." />
              </Button>
              <Button
                size="lg"
                aria-label="Cancel submission."
                onClick={() => setFormState({ status: "filling" })}
              >
                No
                <PenIcon data-icon="inline-end" />
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {formState.status === "submitting" && <BookingShimmer />}
    </>
  );
}
