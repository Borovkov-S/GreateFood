"use client";

import Button from "@/src/components/common/button";
import Input from "@/src/components/common/input";
import { useState } from "react";

interface Props {
  wrapperStyles: string;
  inputStyles: string;
  title: "Ингредиенты" | "Шаги приготовления";
  placeholder?: string;
}

export function IngredientsOrStepsBlock({
  wrapperStyles,
  inputStyles,
  title,
  placeholder,
}: Props) {
  const [inputsAmount, setInputsAmount] = useState<number[]>([]);
  const [currentInputValue, setCurrentInputValue] = useState<string>("");

  return (
    <div className={`${wrapperStyles} flex flex-col`}>
      <h2 className="mb-2">{title}</h2>
      <div className="space-y-3">
        <Input
          styles={`${inputStyles} w-full`}
          placeholder={placeholder}
          name={title === "Ингредиенты" ? "ingredients" : "steps"}
          onChange={(e) => setCurrentInputValue(e.target.value)}
        />
        {inputsAmount.map((num) => (
          <Input
            key={num}
            styles={`${inputStyles} w-full`}
            name={title === "Ингредиенты" ? "ingredients" : "steps"}
            onChange={(e) => setCurrentInputValue(e.target.value)}
          />
        ))}
      </div>
      <Button
        type="button"
        styles="mx-auto text-3xl font-normal leading-0 px-[0px] py-[0px] size-10 mt-3"
        onClick={() => setInputsAmount((prev) => [...prev, Date.now()])}
      >
        +
      </Button>
    </div>
  );
}
