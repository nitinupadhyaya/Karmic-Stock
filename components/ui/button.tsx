import * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "secondary" | "destructive";
}

export function Button({
  variant = "default",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "px-4 py-2 rounded-lg font-medium transition focus:outline-none focus:ring";

  let styles = "";

  switch (variant) {
    case "outline":
      styles = "border border-gray-400 text-gray-700 hover:bg-gray-100";
      break;
    case "secondary":
      styles = "bg-gray-100 text-gray-800 hover:bg-gray-200";
      break;
    case "destructive":
      styles = "bg-red-600 text-white hover:bg-red-700";
      break;
    default:
      styles = "bg-green-500 text-white hover:bg-green-600";
  }

  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
