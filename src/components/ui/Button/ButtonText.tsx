interface ButtonProps {
  children: React.ReactNode;
}

export function Text({ children }: ButtonProps) {
  return <span>{children}</span>;
}
