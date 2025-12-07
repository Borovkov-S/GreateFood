"use client";

import Title from "@/src/components/common/title";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import Ingredients from "./ingredients";
import NutritionalsBlock from "./nutritionals-block";
import StepsBlock from "./steps-block";
import { useEffect, useLayoutEffect } from "react";
import { UseRecipeStore } from "@/src/store/use-recipe-store";

function RecipePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const fetchRecipe = UseRecipeStore((state) => state.fetchData);
  const currentRecipe = UseRecipeStore((state) => state.recipe);
  const isLoading = UseRecipeStore((state) => state.isLoading);

  useLayoutEffect(() => {
    fetchRecipe(id);
  }, [id, fetchRecipe]);

  if (isLoading) {
    return;
  }

  console.log(currentRecipe);

  if (currentRecipe) {
    return (
      <div className="space-y-10">
        <Title>{currentRecipe!.title}</Title>
        <div className="bg-gray-300 p-5 rounded-4xl flex">
          <Image
            src={currentRecipe!.image}
            alt={currentRecipe!.title}
            width="700"
            height="400"
            className="max-w-135 rounded-3xl"
          />
          <div className="w-[45%] mx-auto space-y-10">
            <NutritionalsBlock {...currentRecipe!.nutritionalValues} />
            <Ingredients ingredients={currentRecipe!.ingredients} />
          </div>
        </div>
        <StepsBlock steps={currentRecipe!.steps} />
      </div>
    );
  } else {
    router.push("/not-found");
  }
}

export default RecipePage;
