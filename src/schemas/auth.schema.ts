import * as z from "zod";
const password = z.string().min(6, "Use at least 6 characters");
export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});
export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name"),
    email: z.email("Enter a valid email address"),
    phone: z.string().regex(/^[+0-9\s()-]{8,18}$/, "Enter a valid phone number"),
    password,
    rePassword: z.string().min(1, "Confirm your password"),
  })
  .refine((v) => v.password === v.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match",
  });
export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    password,
    rePassword: z.string().min(1, "Confirm your password"),
  })
  .refine((v) => v.password === v.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match",
  });
export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
export interface ForgotFormValues {
  email: string;
  code: string;
  password: string;
  confirm: string;
}
