function Ingredients({
  ingredients,
}: {
  ingredients: { [key: string]: string };
}) {
  const amounOfColumns =
    Object.keys(ingredients).length > 8
      ? "2"
      : Object.keys(ingredients).length > 16
      ? "3"
      : 1;

  return (
    <ul className={`columns-${amounOfColumns}`}>
      {Object.keys(ingredients).map((ingredient, i) => (
        <li key={i} className="">
          {ingredient} - {ingredients[ingredient]}
        </li>
      ))}
    </ul>
  );
}

export default Ingredients;
