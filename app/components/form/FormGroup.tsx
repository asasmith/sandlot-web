interface FormGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function FormGroup({ children, ...props }: FormGroupProps) {
  return (
    <div className="flex flex-col items-center gap-4 w-full" {...props}>
      {children}
    </div>
  );
}
