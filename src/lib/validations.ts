import { z } from 'zod';

// Auth form validation schemas
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
});

export const registerSchema = z
  .object({
    email: z
      .string()
      .min(1, 'Email is required')
      .email('Please enter a valid email address'),
    password: z
      .string()
      .min(1, 'Password is required')
      .min(8, 'Password must be at least 8 characters')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        'Password must contain at least one uppercase letter, one lowercase letter, and one number'
      ),
    confirmPassword: z
      .string()
      .min(1, 'Please confirm your password'),
    role: z.enum(['member', 'treasurer', 'owner']),
    agreeToTerms: z
      .boolean()
      .refine((val) => val === true, {
        message: 'You must agree to the terms and conditions',
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const chamaCreateSchema = z.object({
  name: z
    .string()
    .min(1, 'Chama name is required')
    .min(3, 'Chama name must be at least 3 characters')
    .max(50, 'Chama name must not exceed 50 characters'),
  description: z
    .string()
    .min(1, 'Description is required')
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must not exceed 500 characters'),
});

export const memberInviteSchema = z.object({
  member_email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
});

export const contributionSchema = z.object({
  amount: z
    .number()
    .min(0.01, 'Amount must be greater than 0')
    .max(1000000, 'Amount must not exceed KES 1,000,000'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ChamaCreateFormData = z.infer<typeof chamaCreateSchema>;
export type MemberInviteFormData = z.infer<typeof memberInviteSchema>;
export type ContributionFormData = z.infer<typeof contributionSchema>;
