import Image from "next/image";
import RecipeCardProps from "@/src/shared/types/recipe-card.interface";
import Link from "next/link";
import { LINKS } from "@/src/config/site.config";

function RecipeCard({
  id,
  image,
  title,
  cookingTime,
  calories,
}: RecipeCardProps) {
  return (
    <li className=" border rounded-xl max-w-70 overflow-hidden shadow-2xl hover:shadow-gray-500">
      <Link href={LINKS.RECIPE(String(id))}>
        <Image
          src={image}
          alt="Картинка"
          width="300"
          height="100"
          className="w-full"
        />
        <div className="p-3">
          <h2 className="font-bold text-xl">{title}</h2>
          <div className="flex gap-x-5 mt-5">
            <p>{cookingTime}</p>
            <p>{calories} Ккал</p>
          </div>
        </div>
      </Link>
    </li>
  );
}

export default RecipeCard;
