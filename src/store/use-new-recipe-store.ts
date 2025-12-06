import { create } from "zustand";
import Recipe from "../shared/types/recipe.interface ";

const initialState: Recipe = {
  id: "",
  cookingTime: "",
  image: "",
  ingredients: [],
  steps: [],
  title: "",
  nutritionalValues: {
    calories: "",
    carbohydrates: "",
    fats: "",
    proteins: "",
  },
};

interface NewRecipeState extends Recipe {
  setRecipe: ({
    name,
    value,
  }: {
    name: string;
    value: FormDataEntryValue;
  }) => void;
  resetRecipe: () => void;
}

export const useNewRecipeStore = create<NewRecipeState>()((set) => ({
  ...initialState,
  setRecipe: ({ name, value }) =>
    set((state) => {
      if (name === "ingredients" || name === "steps") {
        return {
          [name]: [...state[name], value],
        };
      } else {
        return { [name]: value };
      }
    }),
  resetRecipe: () => set(initialState),
}));
