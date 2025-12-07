import Nutritionals from "./nutritionals.interface";
import { Step } from "./step.interface";

export default interface Recipe {
  id: number;
  image: string;
  title: string;
  cookingTime: string;
  nutritionalValues: Nutritionals;
  ingredients: string[];
  steps: Step[];
}
