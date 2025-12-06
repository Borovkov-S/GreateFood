import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  styles?: string;
}

export const Button = ({ styles, ...props }: ButtonProps) => {
  return (
    <button
      className={`cursor-pointer border rounded-lg hover:text-(--hover-color) px-3 py-1 ${styles}`}
      {...props}
    ></button>
  );
};

export default Button;
