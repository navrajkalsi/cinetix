import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";
import { Separator } from "@/components/ui/separator";
import { useGoogleLogin } from "@react-oauth/google";
import { useState } from "react";
import { showErrorToast, showUserToast } from "@/utils";
import LoadScreen from "@/components/LoadScreen";
import { api } from "./api";
import {
  type EmailSchema,
  type FormSchema,
  type FormState,
  type NameSchema,
  type OtpSchema,
} from "./types";
import EmailForm from "./forms/EmailForm";
import NameForm from "./forms/NameForm";
import OtpForm from "./forms/OtpForm";
import { ArrowLeft } from "lucide-react";

export default function SignIn() {
  const [formState, setFormState] = useState<FormState>({ status: "email" });
  const [emailExists, setEmailExists] = useState<boolean | undefined>();
  const [googleBusy, setGoogleBusy] = useState(false);
  const navigate = useNavigate();

  async function handleEmailSubmit(data: EmailSchema) {
    try {
      const res = await api.emailExists(data.email);
      setEmailExists(res.exists !== false);
      return setFormState(
        res.exists !== false
          ? {
            status: "otp",
            email: { email: res.email },
            name: { first_name: res.exists[0], last_name: res.exists[1] },
          }
          : { status: "name", email: { email: res.email } },
      );
    } catch {
      return showErrorToast(
        "Failed to check if this email exists. Please try again.",
      );
    }
  }

  function handleNameSubmit(data: NameSchema, email: EmailSchema) {
    setFormState({ status: "otp", email, name: { ...data } });
  }

  function handleOtpSubmit(
    data: OtpSchema,
    name: NameSchema,
    email: EmailSchema,
  ) {
    const final: FormSchema = { ...data, ...name, ...email };
    return handleSubmit(final);
  }

  function handleSubmit(data: FormSchema) {
    console.log(data);
  }

  const onGoogleError = () => {
    showErrorToast("Failed to sign in. Please try again.");
    setGoogleBusy(false);
  };

  const googleLogin = useGoogleLogin({
    flow: "auth-code",
    ux_mode: "popup",
    onSuccess: async (res) => {
      try {
        const user = await api.authGoogle(res.code);
        showUserToast(user.first_name + " " + user.last_name);
        navigate("/bookings", { replace: true });
        setGoogleBusy(false);
      } catch {
        onGoogleError();
      }
    },
    onError: onGoogleError,
    onNonOAuthError: onGoogleError,
  });

  return (
    <>
      <Card className="mx-auto w-full max-w-xs max-h-3/4 overflow-y-auto z-10 [--card-spacing:--spacing(6)]">
        <CardHeader>
          <CardTitle>
            {emailExists === undefined && "Login or create a new account"}
            {emailExists === false && "Create a new account"}
            {emailExists && "Login to existing account"}
          </CardTitle>
          <CardDescription>
            {formState.status === "email" && "Enter your email."}
            {formState.status === "name" && "Enter your name."}
            {formState.status === "otp" && "Enter the OTP sent to your email."}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {formState.status === "email" && (
            <EmailForm handleSubmit={handleEmailSubmit} />
          )}
          {formState.status === "name" && (
            <NameForm
              handleSubmit={(data) => handleNameSubmit(data, formState.email)}
            />
          )}
          {formState.status === "otp" && (
            <OtpForm
              handleSubmit={(data) =>
                handleOtpSubmit(data, formState.name, formState.email)
              }
            />
          )}
        </CardContent>

        <CardFooter>
          <FieldGroup className="gap-4">
            {formState.status === "email" ? (
              <>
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
              </>
            ) : (
              <Field>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => {
                    switch (formState.status) {
                      case "name":
                        return setFormState({ status: "email" });
                      case "otp":
                        return setFormState(
                          emailExists
                            ? { status: "email" }
                            : { ...formState, status: "name" },
                        );
                    }
                  }}
                >
                  <ArrowLeft /> Back
                </Button>
              </Field>
            )}

            <div className="relative my-4">
              <Separator className="h-0.5 w-full bg-muted rounded-full" />
              <span className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 p-2 bg-card text-muted-foreground text-center">
                Or try it
              </span>
            </div>

            <FieldDescription className="text-center flex text-xs mb-2 mx-auto">
              <Link to="/creator/bookings/">
                Checkout the creator's collection.
              </Link>
            </FieldDescription>
          </FieldGroup>
        </CardFooter>
      </Card>

      {googleBusy && <LoadScreen content="Continue in external window" />}
    </>
  );
}
