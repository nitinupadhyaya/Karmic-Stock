import * as React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:border-green-400 ${className}`}
      {...props}
    />
  );
}
