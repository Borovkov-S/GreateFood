function Ingredients({
  ingredients,
}: {
  ingredients: string[];
}) {
  const amounOfColumns =
    Object.keys(ingredients).length > 8
      ? "2"
      : Object.keys(ingredients).length > 16
      ? "3"
      : 1;

  return (
    <ul className={`columns-${amounOfColumns}`}>
      {ingredients.map((ingredient, i) => (
        <li key={i} className="">
          {ingredient}
        </li>
      ))}
    </ul>
  );
}

export default Ingredients;
