import { create } from "zustand";
import Recipe from "../shared/types/recipe.interface ";

type RecipeState = {
  recipes: Recipe[];
  fetchData: () => void;
};

export const UseRecipesStore = create<RecipeState>((set) => ({
  recipes: [],
  fetchData: async () => {
    try {
      const response = await fetch("api/recipes");
      const recipesData = await response.json();

      set({
        recipes: recipesData,
      });
    } catch (e) {
      if (e instanceof Error) {
        throw new Error(`Ошибка загрузки рецептов, ${e.message}`);
      } else {
        console.log("Ошибка загрузки рецептов");
      }
    }
  },
}));
