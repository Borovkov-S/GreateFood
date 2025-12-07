import { recipes } from "@/drizzle/schema";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const recipeList = await db.select().from(recipes);
  console.log("recipeList", recipeList);
  return NextResponse.json(recipeList);
}
