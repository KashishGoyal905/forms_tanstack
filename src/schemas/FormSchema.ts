import { z } from "zod";

export const formSchema = z.object({
    name: z.string().min(3, "name must contain atleast 3 characters"),
    email: z.email("please enter a valid email address"),
    password: z.string().min(8, "Password must contain atleast 8 characters"),
    confirmPassword: z.string().min(8, "Please confrim your password"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ['confirmPassword'],
});


export type FormDataType = z.infer<typeof formSchema>;