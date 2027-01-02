import * as z from "zod";

const otpPattern = /^[0-9]{4}$/;

export const formSchema = z.object({
  email: z.email("Please enter a valid email."),
  first_name: z.string().trim().min(1, "Please enter a valid first name."),
  last_name: z.string().trim().min(1, "Please enter a valid last name."),
  otp: z.string().regex(otpPattern, "Please enter a 4 digit OTP."),
});
export const emailSchema = formSchema.pick({ email: true });
export const nameSchema = formSchema.pick({
  first_name: true,
  last_name: true,
});
export const otpSchema = formSchema.pick({ otp: true });

// ts type constructed by zod after validation
export type FormSchema = z.infer<typeof formSchema>;
export type EmailSchema = z.infer<typeof emailSchema>;
export type NameSchema = z.infer<typeof nameSchema>;
export type OtpSchema = z.infer<typeof otpSchema>;

// part of the form visible to the user
export type FormState =
  | { status: "email" }
  | { status: "name"; email: EmailSchema }
  | { status: "otp"; email: EmailSchema; name: NameSchema };

export interface User {
  first_name: string;
  last_name: string;
  email: string | null;
  profile_picture: string | null;
}

export interface EmailExists {
  email: string;
  exists: false | [string, string];
}
