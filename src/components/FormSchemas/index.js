import { z } from "zod";

export const createFormSchema = () => {
  return z
    .object({
      userName: z
        .string()
        .min(2, { message: "Name must be at least 2 characters long" }),
      userEmail: z.string().email({ message: "Invalid email address" }),
      userPassword: z
        .string()
        .min(8, "Password must be at least 8 characters long")
        .regex(/\p{Lower}/u, "Must contain a lowercase letter")
        .regex(/\p{Upper}/u, "Must contain a uppercase letter")
        .regex(/\d/, "Must contain a number")
        .regex(/[@$!%*?,.&]/, "Must contain a special character"),
      userPasswordConfirm: z
        .string()
        .min(8, "Password must be at least 8 characters long")
        .regex(/\p{Lower}/u, "Must contain a lowercase letter")
        .regex(/\p{Upper}/u, "Must contain a uppercase letter")
        .regex(/\d/, "Must contain a number")
        .regex(/[@$!%*?,.&]/, "Must contain a special character"),
      userBirthday: z.coerce
        .date()
        .max(
          new Date(
            new Date().getFullYear() - 18,
            new Date().getMonth(),
            new Date().getDate(),
          ),
          { message: "You must be at least 18 years old" },
        ),

      userRole: z.enum(["user", "admin"]),
      accessCode: z.string().optional(),
      acceptTerms: z.literal(true, {
        errorMap: () => ({
          message: "You must accept the terms and conditions",
        }),
      }),
    })
    .refine((data) => data.userPassword === data.userPasswordConfirm, {
      message: "Passwords do not match",
      path: ["userPasswordConfirm"],
    })

    .superRefine((data, ctx) => {
      if (
        data.userRole === "admin" &&
        (!data.accessCode || data.accessCode.trim() === "")
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Access code is required for admins",
          path: ["accessCode"],
        });
      }
    });
};
