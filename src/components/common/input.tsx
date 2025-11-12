import React, { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  styles?: string;
}

const Input = ({ styles, ...props }: InputProps) => {
  return (
    <input
      type="text"
      className={`border border-gray-500 rounded-xl px-4 py-1.5 focus:outline-green-300 placeholder:text-gray-500 ${styles}`}
      {...props}
    />
  );
};

export default Input;
