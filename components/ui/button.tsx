import * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
}

export function Button({ variant = "default", className = "", ...props }: ButtonProps) {
  const base =
    "px-4 py-2 rounded-lg font-medium transition focus:outline-none focus:ring";
  const styles =
    variant === "outline"
      ? "border border-gray-400 text-gray-700 hover:bg-gray-100"
      : "bg-green-500 text-white hover:bg-green-600";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
