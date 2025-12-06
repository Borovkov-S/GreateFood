import React, { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  styles?: string;
}

const Input = ({ styles, ...props }: InputProps): ReactNode => {
  return (
    <input
      type="text"
      className={`border border-(--light-color) rounded-xl px-4 py-1.5 focus:outline-green-500 placeholder:text-gray-500 ${styles}`}
      {...props}
    />
  );
};

export default Input;
