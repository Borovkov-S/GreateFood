import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  json,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  nickname: text("nickname").unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const recipes = pgTable("recipes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  image: text("image"),
  cookingTime: text("cooking_time").notNull(),
  nutritionalValues: json("nitritional_values").$type<{
    calories: string;
    proteins: string;
    fats: string;
    carbohydrates: string;
  }>(),
  ingredients: text("ingredients").array(),
  steps: json("steps").array().$type<
    Array<{
      step: string;
      instruction: string;
    }>
  >(),
  userId: integer("user_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type User = typeof users.$inferInsert;
export type Recipe = typeof recipes.$inferInsert;
