"use client";

import Title from "@/src/components/common/title";
import { RECIPES } from "@/src/shared/data/recipes.data";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import Ingredients from "./ingredients";
import NutritionalsBlock from "./nutritionals-block";
import StepsBlock from "./steps-block";

function RecipePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const data = RECIPES.find((recipe) => recipe.id === id);

  if (data) {
    const { title, image, nutritionalValues, ingredients, steps } = data;

    return (
      <div className="space-y-10">
        <Title>{title}</Title>
        <div className="bg-gray-300 p-5 rounded-4xl flex">
          <Image
            src={image}
            alt={title}
            width="700"
            className="max-w-135 rounded-3xl"
          />
          <div className="w-[45%] mx-auto space-y-10">
            <NutritionalsBlock {...nutritionalValues} />
            <Ingredients ingredients={ingredients} />
          </div>
        </div>
        <StepsBlock steps={steps} />
      </div>
    );
  } else {
    router.push("/not-found");
  }
}

export default RecipePage;
