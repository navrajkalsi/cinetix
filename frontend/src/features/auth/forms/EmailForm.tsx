import { emailSchema, type EmailSchema } from "../types";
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
  handleSubmit: (data: EmailSchema) => void;
}

export default function EmailForm({ handleSubmit }: Props) {
  const form = useForm<EmailSchema>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  });

  return (
    <form id="email-form" onSubmit={form.handleSubmit(handleSubmit)} noValidate>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                {...field}
                id="email"
                type="email"
                placeholder="cinetix@example.com"
                autoComplete="email"
                formNoValidate
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Field>
          <Button
            type="submit"
            form="email-form"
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
