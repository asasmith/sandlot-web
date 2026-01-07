'use client';
import { ActionResponse, signUp } from '@/app/actions/auth';
import { FormGroup } from '@/app/components/form/FormGroup';
import { FormInput } from '@/app/components/form/FormInput';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useActionState } from 'react';

const initialState: ActionResponse = {
  success: true,
  message: '',
  errors: undefined,
};

export default function SignUpPage() {
  const router = useRouter();

  async function formActionCb(_prevState: ActionResponse, formData: FormData) {
    try {
      const result = await signUp(formData);
      if (result.success) {
        router.push('/dashboard');
      }

      return result;
    } catch (e) {
      return {
        success: false,
        message: (e as Error).message || 'unknown error occurred',
        errors: undefined,
      };
    }
  }

  const [state, formAction, isPending] = useActionState<
    ActionResponse,
    FormData
  >(formActionCb, initialState);

  if (isPending) {
    return <p>Submitting...</p>;
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen dark:bg-surface-dark light:bg-surface-light">
      <form
        action={formAction}
        className="flex flex-col items-center gap-4 p-10 w-1/2 text-surface"
      >
        <FormGroup>
          <FormInput id="firstName" name="firstName" placeholder="First Name" />
          {state?.errors?.properties?.firstName?.errors && (
            <p id="error-first-name" className="text-sm text-red-500">
              {state.errors.properties.email.errors[0]}
            </p>
          )}
        </FormGroup>
        <FormGroup>
          <FormInput id="lastName" name="lastName" placeholder="Last Name" />
          {state?.errors?.properties?.lastName?.errors && (
            <p id="error-last-name" className="text-sm text-red-500">
              {state.errors.properties.email.errors[0]}
            </p>
          )}
        </FormGroup>
        <FormGroup>
          <FormInput id="email" name="email" type="email" placeholder="Email" />
          {state?.errors?.properties?.email?.errors && (
            <p id="error-password" className="text-sm text-red-500">
              {state.errors.properties.email.errors[0]}
            </p>
          )}
        </FormGroup>
        <FormGroup>
          <FormInput
            id="password"
            name="password"
            type="password"
            placeholder="Password"
          />
          {state?.errors?.properties?.password?.errors && (
            <p id="error-password" className="text-sm text-red-500">
              {state.errors.properties.password.errors[0]}
            </p>
          )}
        </FormGroup>
        <FormGroup>
          <FormInput
            id="confirm-password"
            name="confirm-password"
            type="password"
            placeholder="Confirm Password"
          />
          {state?.errors?.properties?.password?.errors && (
            <p id="error-password" className="text-sm text-red-500">
              {state.errors.properties.password.errors[0]}
            </p>
          )}
        </FormGroup>
        <button
          type="submit"
          className="bg-sandlot-blue text-surface-dark rounded-md font-bold font-xl w-1/2 h-10 hover:cursor-pointer hover:bg-surface hover:text-sandlot-orange transition-colors"
        >
          Sign Up
        </button>
      </form>
      <p className="text-white">Already have an account?</p>
      <Link
        href="/sign-in"
        className="text-white hover:underline hover:text-sandlot-blue transition-all"
      >
        Sign In
      </Link>
    </div>
  );
}
