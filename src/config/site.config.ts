export const LINKS = {
  HOME: "/",
  INGREDIENTS: "/ingredients",
  ABOUT: "/about",
};

export const siteConfig = {
  title: "Greate Food",
  description: "Рецепты здоровой пищи",
  navItems: [
    { href: LINKS.HOME, label: "Рецепты" },
    { href: LINKS.INGREDIENTS, label: "Ингредиенты" },
    { href: LINKS.ABOUT, label: "О нас" },
  ],
};
