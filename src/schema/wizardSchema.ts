import { z } from 'zod';

export const step1Schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required').refine(date => {
    const parsedDate = new Date(date);
    return !isNaN(parsedDate.getTime()) && parsedDate < new Date();
  }, { message: 'Invalid date of birth' })
});

export const step2Base = z.object({
  email: z.string().min(1, 'Email is required').email('Email must contain a valid @ domain'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Confirm password must be at least 8 characters')
});

export const step2Schema = step2Base.refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword']
});

export const wizardSchema = z.object({
  ...step1Schema.shape,
  ...step2Base.shape,
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword']
});

export type WizardFormData = z.infer<typeof wizardSchema>;
