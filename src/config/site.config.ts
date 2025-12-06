export const LINKS = {
  HOME: "/",
  INGREDIENTS: "/ingredients",
  ABOUT: "/about",
  ADD_RECIPE: "/add-recipe",
  RECIPE: (id: string) => `/recipe/${id}`,
  PROFILE: (id: string) => `/profile/${id}`,
};

export const siteConfig = {
  homePage: {
    title: "Рецепты",
    description: "Рецепты здоровой пищи",
  },
  ingredientsPage: {
    title: "Ингредиенты",
    description: "Ингредиенты здоровой пищи",
  },
  aboutPage: {
    title: "О нас",
    description: "Готовка вкусно и полезно",
  },
  profilePage: {
    title: "Профиль",
  },
  navItems: [
    { href: LINKS.HOME, label: "Рецепты" },
    { href: LINKS.INGREDIENTS, label: "Ингредиенты" },
    { href: LINKS.ABOUT, label: "О нас" },
  ],
};
