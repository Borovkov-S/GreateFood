import Nutritionals from "@/src/shared/types/nutritionals.interface";

function NutritionalsBlock({
  calories,
  fats,
  proteins,
  carbohydrates,
}: Nutritionals) {
  return (
    <div className="flex text-xl gap-x-7 bg-gray-200 py-2 px-5 rounded-xl font-semibold text-center">
      <div>
        <p>Ккал</p>
        <p>{calories}</p>
      </div>
      <div>
        <p>Жиры</p>
        <p>{fats}</p>
      </div>
      <div>
        <p>Белки</p>
        <p>{proteins}</p>
      </div>
      <div>
        <p>Углеводы</p>
        <p>{carbohydrates}</p>
      </div>
    </div>
  );
}

export default NutritionalsBlock;
