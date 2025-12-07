import { create } from "zustand";
import Recipe from "../shared/types/recipe.interface ";

interface RecipeState {
  recipe: Recipe | null;
  isLoading: boolean;
  fetchData: (id: string) => void;
}

export const UseRecipeStore = create<RecipeState>((set) => ({
  isLoading: true,
  recipe: null,
  fetchData: async (id) => {
    try {
      const response = await fetch(`/api/recipe/${id}`);
      const recipeData = await response.json();

      set({ recipe: recipeData.data.recipe, isLoading: false });
    } catch (e) {
      if (e instanceof Error) {
        throw new Error(`Ошибка загрузки рецепта, ${e.message}`);
      } else {
        console.log("Ошибка загрузки рецепта");
      }
    }
  },
}));
