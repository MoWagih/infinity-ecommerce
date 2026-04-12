import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={`border p-2 rounded w-full outline-none focus:ring-2 focus:ring-black ${className}`}
    />
  );
}