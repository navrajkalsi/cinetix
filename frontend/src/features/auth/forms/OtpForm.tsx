import { otpSchema, type OtpSchema } from "../types";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface Props {
  handleSubmit: (data: OtpSchema) => void;
}

export default function OtpForm({ handleSubmit }: Props) {
  const form = useForm<OtpSchema>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  return (
    <form id="otp-form" onSubmit={form.handleSubmit(handleSubmit)} noValidate>
      <FieldGroup>
        <Controller
          name="otp"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <InputOTP
                {...field}
                id="otp"
                autoComplete="one-time-code"
                aria-label="PIN"
                maxLength={4}
                pattern={REGEXP_ONLY_DIGITS}
                onComplete={handleSubmit}
              >
                <InputOTPGroup className="mx-auto">
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                </InputOTPGroup>
              </InputOTP>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Field>
          <Button
            type="submit"
            form="otp-form"
            disabled={form.formState.isSubmitting}
            className="w-full my-1"
          >
            Submit
            {form.formState.isSubmitting && (
              <Spinner data-icon="inline-start" />
            )}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
