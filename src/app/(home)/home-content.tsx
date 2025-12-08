"use client";

import Button from "@/src/components/common/button";
import Title from "@/src/components/common/title";
import RecipeCard from "./recipe-card";
import { useUserStore } from "@/src/store/use-user-store";
import { useRouter } from "next/navigation";
import { LINKS } from "@/src/config/site.config";
import { useEffect } from "react";
import { useRecipesStore } from "@/src/store/use-recipes-store";
import Image from "next/image";

function HomeContent() {
  const isUser = useUserStore((state) => state.email);
  const router = useRouter();
  const fetchRecipe = useRecipesStore((state) => state.fetchData);
  const recipes = useRecipesStore((state) => state.recipes);

  useEffect(() => {
    fetchRecipe();
  }, [fetchRecipe]);

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <Title>Рецепты</Title>
        {isUser && (
          <Button
            type="button"
            styles="border-3 font-bold text-xl py-2"
            onClick={() => router.replace(LINKS.ADD_RECIPE)}
          >
            Добавить рецепт
          </Button>
        )}
      </div>
      <ul>
        {recipes.map(({ id, image, title, cookingTime, nutritionalValues }) => {
          return (
            <RecipeCard
              id={id}
              image={image}
              title={title}
              cookingTime={cookingTime}
              calories={nutritionalValues!.calories}
              key={id}
            />
          );
        })}
      </ul>
    </div>
  );
}

export default HomeContent;
