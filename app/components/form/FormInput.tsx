import { forwardRef } from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const FormInput = forwardRef<HTMLInputElement, InputProps>(
  ({ ...props }, ref) => {
    return (
      <input
        ref={ref}
        className="flex h-10 w-1/2 rounded-md border border-gray-500 bg-neutral-800 px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent disabled:cursor-not-allowed focus-within:border-sandlot-orange focus-visible:border-sandlot-orange"
        {...props}
      />
    );
  },
);

FormInput.displayName = 'FormInput';
