'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import z from 'zod';

const signUpSchema = z
  .object({
    email: z.email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1),
    firstName: z.string('First name is required'),
    lastName: z.string('Last name is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
  });

const signInSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type SignUpData = z.infer<typeof signUpSchema>;
export type SignInData = z.infer<typeof signInSchema>;

export type TreeifiedError = {
  errors: string[];
  properties?: Record<string, { errors: string[] }>;
};

export type ActionResponse = {
  success: boolean;
  message?: string;
  errors?: TreeifiedError;
  error?: string;
};

export async function signIn(formData: FormData): Promise<ActionResponse> {
  const client = await createClient();

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  };

  const validationResult = signInSchema.safeParse(data);
  if (!validationResult.success) {
    return {
      success: false,
      message: 'Validation failed',
      errors: z.treeifyError(validationResult.error),
    };
  }

  const { error: signInError } = await client.auth.signInWithPassword({
    email: data.email,
    password: data.password,
  });

  if (signInError) {
    return {
      success: false,
      message: signInError.message || 'sign in failed',
      errors: z.treeifyError(
        new z.ZodError([
          { message: 'Error checking email', path: ['email'], code: 'custom' },
        ]),
      ),
    };
  }

  return {
    success: true,
    message: 'Sign in successful',
  };
}

export async function signUp(formData: FormData): Promise<ActionResponse> {
  const client = await createClient();

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    confirmPassword: formData.get('confirmPassword') as string,
    firstName: formData.get('firstName') as string,
    lastName: formData.get('lastName') as string,
  };

  const validationResult = signUpSchema.safeParse(data);
  if (!validationResult.success) {
    return {
      success: false,
      message: 'Validation failed',
      errors: z.treeifyError(validationResult.error),
    };
  }

  const { data: existingUser, error: queryError } = await client
    .from('users')
    .select('id')
    .eq('email', data.email)
    .maybeSingle();

  if (queryError) {
    return {
      success: false,
      message: 'Error occured while checking existing user',
      errors: z.treeifyError(
        new z.ZodError([
          { message: 'Error checking email', path: ['email'], code: 'custom' },
        ]),
      ),
    };
  }

  if (existingUser) {
    return {
      success: false,
      message: 'Email is already registered',
      errors: z.treeifyError(
        new z.ZodError([
          { message: 'Email already in use', path: ['email'], code: 'custom' },
        ]),
      ),
    };
  }

  const { data: _signUpData, error: signUpError } = await client.auth.signUp({
    email: data.email,
    password: data.password,
    options: {
      data: {
        first_name: data.firstName,
        last_name: data.lastName,
      },
    },
  });

  if (signUpError) {
    return {
      success: false,
      message: signUpError.message,
      errors: z.treeifyError(
        new z.ZodError([
          {
            code: 'custom',
            path: ['email'],
            message: signUpError.message,
          },
        ]),
      ),
    };
  }

  return {
    success: true,
    message: 'Sign up successful.',
  };
}

export async function signOut(): Promise<void> {
  const client = await createClient();
  const { error: signOutError } = await client.auth.signOut();

  if (signOutError) {
    console.error(signOutError.message);
    return;
  }

  redirect('/sign-in');
}
