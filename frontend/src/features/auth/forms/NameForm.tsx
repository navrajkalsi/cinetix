import { nameSchema, type NameSchema } from "../types";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface Props {
  handleSubmit: (data: NameSchema) => void;
}

export default function NameForm({ handleSubmit }: Props) {
  const form = useForm<NameSchema>({
    resolver: zodResolver(nameSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
    },
  });

  return (
    <form id="name-form" onSubmit={form.handleSubmit(handleSubmit)} noValidate>
      <FieldGroup>
        <Controller
          name="first_name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="first_name">First Name</FieldLabel>
              <Input
                {...field}
                id="first_name"
                placeholder="John"
                autoComplete="given-name"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="last_name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="last_name">Last Name</FieldLabel>
              <Input
                {...field}
                id="last_name"
                placeholder="Doe"
                autoComplete="family-name"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Field>
          <Button
            type="submit"
            form="name-form"
            disabled={form.formState.isSubmitting}
            className="w-full my-1"
          >
            Continue
            {form.formState.isSubmitting && (
              <Spinner data-icon="inline-start" />
            )}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
