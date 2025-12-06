import { StaticImageData } from "next/image";

export default interface RecipeCardProps {
  id: string;
  image: string | StaticImageData;
  title: string;
  cookingTime: string;
  calories: string;
}
