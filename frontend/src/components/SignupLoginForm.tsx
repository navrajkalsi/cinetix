import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "./ui/field";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Link } from "react-router";
import { Separator } from "@base-ui/react";

interface Props {
  operation: "signup" | "login";
}

// source: https://uibakery.io/regex-library/password
const passwordRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{12,}$/;

const schema = z.object({
  email: z.email("Please enter a valid email."),
  password: z
    .string("Please enter a valid password.")
    .min(12, "Password must be at least 12 characters long.")
    .max(128, "Password must be at most 128 characters long.")
    .regex(
      passwordRegex,
      "Password must include an uppercase letter, a lowercase letter, a number, and a special character.",
    ),
});

// ts type constructed by zod after validation
type Infered = z.infer<typeof schema>;

export default function SignupLoginForm({ operation }: Props) {
  const form = useForm<Infered>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const disabled = form.formState.isSubmitting;
  const formId = operation + "form";

  async function onSubmit(data: Infered) {
    console.log(data);
  }

  return (
    <Card className="mx-auto w-full max-w-xs max-h-3/4 overflow-y-auto shadow-black z-10">
      <CardHeader>
        <CardTitle>
          {operation === "signup"
            ? "Sign up for a new account"
            : "Login to your existing account"}
        </CardTitle>
        <CardDescription>Enter your email and password below.</CardDescription>
      </CardHeader>

      <CardContent>
        <form
          id={formId}
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5 h-fit"
        >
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
                    aria-invalid={fieldState.invalid}
                    required
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="w-full flex justify-between">
                    <FieldLabel htmlFor="password">Email</FieldLabel>
                    {operation === "login" && (
                      <Link
                        to="/forgot"
                        className="text-muted-foreground text-sm underline-offset-4 hover:underline"
                      >
                        Forgot password?
                      </Link>
                    )}
                  </div>
                  <Input
                    {...field}
                    id="password"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    required
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter>
        <FieldGroup className="gap-4">
          <Field>
            <Button
              type="submit"
              form={formId}
              disabled={disabled}
              className="w-full my-1"
            >
              {operation === "signup" ? "Sign up" : "Login"}
            </Button>
          </Field>

          <div className="relative my-4">
            <Separator className="h-1 w-full bg-muted rounded-full" />
            <span className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 p-2 bg-card text-muted-foreground">
              Or continue with
            </span>
          </div>

          <Field>
            <Button variant="outline" type="button">
              <svg fill="currentColor" viewBox="0 0 16 16">
                <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
              </svg>
              Apple
            </Button>
          </Field>

          <Field>
            <Button variant="outline" type="button">
              <svg fill="currentColor" viewBox="0 0 16 16">
                <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z" />
              </svg>
              Google
            </Button>
          </Field>

          <Field>
            <Button variant="outline" type="button">
              <svg fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
              </svg>
              GitHub
            </Button>
          </Field>

          <FieldDescription className="text-center">
            {operation === "signup" ? (
              <>
                Already have an account? <Link to="/login">Login</Link>
              </>
            ) : (
              <>
                Don't have an account? <Link to="/signup">Sign up</Link>
              </>
            )}
          </FieldDescription>
        </FieldGroup>
      </CardFooter>
    </Card>
  );
}
