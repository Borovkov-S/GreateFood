import { StaticImageData } from "next/image";
import Nutritionals from "./nutritionals.interface";
import { Step } from "./step.interface";

export default interface Recipe {
  id: string;
  image: string | StaticImageData;
  title: string;
  cookingTime: string;
  nutritionalValues?: Nutritionals;
  ingredients: string[];
  steps: Step[];
}
