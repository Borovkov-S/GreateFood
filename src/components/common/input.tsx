import React, { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  theme?: "dark" | "light";
  styles?: string;
}

const Input = ({
  styles,
  theme = "light",
  ...props
}: InputProps): ReactNode => {
  return (
    <input
      type="text"
      className={`border border-(--${theme}-color) rounded-xl px-4 py-1.5 focus:outline-green-500 placeholder:text-gray-500 ${styles}`}
      {...props}
    />
  );
};

export default Input;
