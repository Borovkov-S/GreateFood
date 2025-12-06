export function generateId() {
  const stringId = String(Math.random).slice(2, 15);
  const numberId = String(Math.random()).slice(2, 15);

  let resultId = "";

  for (let i = 0; i < stringId.length; i++) {
    const number = Number(String(Math.random()).slice(2, 3));
    if (number <= 5) {
      resultId += numberId[i];
    } else {
      resultId +=
        number % 2 === 0 ? stringId[i] : stringId[stringId.length - i];
    }
  }

  return resultId
    .split("")
    .filter((s) => s !== " ")
    .join("");
}
