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
import { Separator } from "./ui/separator";
import { useGoogleLogin } from "@react-oauth/google";
import { useGitHubLogin } from "@react-oauth/github";
import { useState } from "react";
import { Spinner } from "./ui/spinner";
import { showErrorToast } from "@/utils";
import { authGoogle } from "@/api/auth";

const schema = z.object({
  email: z.email("Please enter a valid email."),
});

// ts type constructed by zod after validation
type Inferred = z.infer<typeof schema>;

const githubClientId: string = import.meta.env.VITE_GITHUB_CLIENT_ID;

export default function SignInForm() {
  const form = useForm<Inferred>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
    },
  });

  const [googleBusy, setGoogleBusy] = useState(false);

  const disabled = form.formState.isSubmitting;

  async function onSubmit(data: Inferred) {
    console.log(data);
  }

  const googleLogin = useGoogleLogin({
    flow: "auth-code",
    ux_mode: "popup",
    onSuccess: async (res) => {
      try {
        await authGoogle(res.code);
      } catch (e) {
        showErrorToast("Failed to sign in. Please try again.");
        console.log(e);
      } finally {
        setGoogleBusy(false);
      }
    },
    onError: (e) => {
      setGoogleBusy(false);
      console.log(e);
    },
    onNonOAuthError: (e) => {
      setGoogleBusy(false);
      console.log(e);
    },
  });
  const { initiateGitHubLogin: githubLogin, isLoading: githubBusy } =
    useGitHubLogin({
      clientId: githubClientId,
      onSuccess: async (res) => {
        console.log(res);
      },
      onError: async (e) => {
        console.log(e);
      },
    });

  const busy = googleBusy || githubBusy;

  return (
    <>
      <Card className="mx-auto w-full max-w-xs max-h-3/4 overflow-y-auto z-10 [--card-spacing:--spacing(6)]">
        <CardHeader>
          <CardTitle>Login or create a new account</CardTitle>
          <CardDescription>Enter your email below.</CardDescription>
        </CardHeader>

        <CardContent>
          <form id="signin-form" onSubmit={form.handleSubmit(onSubmit)}>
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
                form="signin-form"
                disabled={disabled}
                className="w-full my-1"
              >
                Continue
              </Button>
            </Field>

            <div className="relative my-4">
              <Separator className="h-0.5 w-full bg-muted rounded-full" />
              <span className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 p-2 bg-card text-muted-foreground">
                Or continue with
              </span>
            </div>

            <Field>
              <Button
                variant="outline"
                type="button"
                onClick={() => {
                  setGoogleBusy(true);
                  googleLogin();
                }}
              >
                <svg fill="currentColor" viewBox="0 0 16 16" aria-hidden>
                  <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z" />
                </svg>
                Google
              </Button>
            </Field>

            <Field>
              <Button variant="outline" type="button" onClick={githubLogin}>
                <svg fill="currentColor" viewBox="0 0 16 16" aria-hidden>
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                </svg>
                GitHub
              </Button>
            </Field>

            <Separator className="h-0.5 w-full bg-muted rounded-full my-2" />

            <FieldDescription className="text-center flex flex-col text-xs gap-2">
              <span>Want to try it first?</span>
              <Link to="/bookings/creator">
                Checkout the creator's collection.
              </Link>
            </FieldDescription>
          </FieldGroup>
        </CardFooter>
      </Card>

      {busy && (
        <div className="fixed size-full top-0 left-0 z-50 bg-foreground/5 backdrop-blur-lg flex justify-center items-center gap-2 text-xl pointer-events-none">
          Continue in external window
          <Spinner className="size-6" />
        </div>
      )}
    </>
  );
}
