import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

export const contactSchema = z.object({
  firstName: z
    .string()
    .min(2, { message: "First name must be at least 2 characters" }),
  lastName: z
    .string()
    .min(2, { message: "Last name must be at least 2 characters" }),
  email: z
    .string()
    .email({ message: "Please enter a valid professional email address" }),
  phone: z
    .string()
    .min(10, { message: "Phone number must be at least 10 digits" }),
  service: z
    .string({ message: "Please select a service of interest" })
    .min(1, "Service selection is required"),
  message: z
    .string()
    .min(10, { message: "Please provide more details (at least 10 characters)" }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;