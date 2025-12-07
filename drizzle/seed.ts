import { db } from "@/lib/db";
import { users, recipes } from "./schema";;

async function seed() {
  console.log("🌱 Начинаем сидирование...");

  // Создаем тестового пользователя
  const [user] = await db
    .insert(users)
    .values({
      email: "test@example.com",
      nickname: "test user",
      password: "testpassword", // в реальности хешируйте!
    })
    .returning();

  console.log(`✅ Создан пользователь: ${user.email}`);

  // Создаем тестовые рецепты
  const recipeData = [
    {
      title: "Овсяно-банановые оладьи",
      cookingTime: "20 мин",
      image: '/images/banana-pancakes.jpg',
      nutritionalValues: {
        calories: "259",
        proteins: "9",
        fats: "8",
        carbohydrates: "38",
      },
      ingredients: [
        "Соль - 1/2 ч. л",
        "Овсянка - 70 гр",
        "Разрыхлитель - 1/2 ч. л",
        "Корица - 1/2 ч. л",
        "Молоко 2,5% - 60 гр",
        "Яйца - 1 шт",
        "Ванилин - 3 гр",
        "Банан - 1/2 шт",
        "Оливковое масло - 1 ч. л",
        "Мед - 1 ч. л",
        "Свежие ягоды - по вкусу",
      ],
      steps: [
        {
          step: "1",
          instruction: `В овсяную муку добавить разрыхлитель, 
      корицу и соль. Всё перемешать. *Примечание, 
      Овсяную муку можно сделать самому, измельчив 
      овсянку в блендере или перетерев в ступе.`,
        },
        {
          step: "2",
          instruction: `Бананы подавить до состояния пюре.`,
        },
        {
          step: "3",
          instruction: `Добавить к бананам яйца, молоко и ванилин. 
      Тщательно перемешать.`,
        },
        {
          step: "4",
          instruction: `К полученной массе добавить овсяную 
        муку и перемешать до однородного состояния.`,
        },
        {
          step: "5",
          instruction: `Блинчики обжарить на разогретой 
        сковороде с добавлением небольшого количества масла.`,
        },
        {
          step: "6",
          instruction: `Подать со свежими ягодами и мёдом.`,
        },
      ],
    },
  ];

  const insertedRecipes = await db
    .insert(recipes)
    .values(recipeData)
    .returning();

  console.log(`✅ Создано рецептов: ${insertedRecipes.length}`);
  console.log("🎉 Сидирование завершено!");
}

seed().catch(console.error);
