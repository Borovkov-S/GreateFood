"use client";

import Button from "@/src/components/common/button";
import Input from "@/src/components/common/input";
import Title from "@/src/components/common/title";
import { useUserStore } from "@/src/store/use-user-store";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect } from "react";
import { IngredientsOrStepsBlock } from "./ingredients-or-steps-block";
import { useNewRecipeStore } from "@/src/store/use-new-recipe-store";
import { useShallow } from "zustand/shallow";

function AddRecipePage() {
  const isUser = useUserStore((state) => state.email);
  const isLoaded = useUserStore((state) => state.isHydrated);
  const { title, cookingTime, setRecipe } = useNewRecipeStore(
    useShallow((state) => ({
      title: state.title,
      cookingTime: state.cookingTime,
      setRecipe: state.setRecipe,
    }))
  );
  // const router = useRouter();

  // useEffect(() => {
  //   if (!isUser) {
  //     router.replace("/not-found");
  //   }
  // }, [isUser, router]);

  // if (!isLoaded || !isUser) {
  //   return null;
  // }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    for (const [name, value] of formData.entries()) {
      setRecipe({ name, value });
    }
  };

  const inputStyles = "border-black text-lg font-normal";
  const wrapperStyles = "rounded-3xl p-5 bg-gray-200";

  return (
    <div className="bg-gray-300 p-10 rounded-4xl space-y-10">
      <Title>Добавление рецепта</Title>
      <form
        onSubmit={onSubmit}
        className="space-y-5 w-[70%] mx-auto text-xl font-semibold pb-5"
      >
        <div className={`flex gap-x-10 ${wrapperStyles}`}>
          <label className="flex w-full flex-col gap-y-2">
            Название блюда
            <Input
              placeholder="Введите название"
              styles={inputStyles}
              value={title}
              name="title"
              onChange={(e) =>
                setRecipe({ name: "title", value: e.target.value })
              }
            />
          </label>
          <label className="flex w-[50%] flex-col gap-y-2">
            Время приготовления
            <Input
              placeholder="Введите время"
              styles={inputStyles}
              name="cookingTime"
              value={cookingTime}
              onChange={(e) =>
                setRecipe({ name: "cookingTime", value: e.target.value })
              }
            />
          </label>
        </div>
        <IngredientsOrStepsBlock
          wrapperStyles={wrapperStyles}
          inputStyles={inputStyles}
          title="Ингредиенты"
          placeholder="Пример: Соль - 1 ч. л"
        />
        <IngredientsOrStepsBlock
          wrapperStyles={wrapperStyles}
          inputStyles={inputStyles}
          title="Шаги приготовления"
        />
        <Button styles="float-right">Сохранить</Button>
      </form>
    </div>
  );
}

export default AddRecipePage;
