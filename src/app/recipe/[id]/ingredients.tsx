function Ingredients({ ingredients }: { ingredients: string[] }) {
  const amountOfColumns =
    ingredients.length > 8 ? "2" : ingredients.length > 16 ? "3" : 1;

  return (
    <ul className={`columns-${amountOfColumns}`}>
      {ingredients.map((ingredient, i) => (
        <li key={i} className="">
          {ingredient}
        </li>
      ))}
    </ul>
  );
}

export default Ingredients;
