import { users } from "@/drizzle/schema";
import { db } from "@/lib/db";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest) {
  const { id: userId, nickname, password } = await request.json();

  if (!nickname && !password) {
    return NextResponse.json(
      { success: false, error: "Invalid DATA" },
      { status: 400 }
    );
  }

  const [newUser] = await db
    .update(users)
    .set({ nickname, password, updatedAt: new Date() })
    .where(eq(users.id, userId))
    .returning();

  const newUserWithoutPassword = {
    id: newUser.id,
    email: newUser.email,
    nickname: newUser.nickname,
  };

  return NextResponse.json({
    success: true,
    data: newUserWithoutPassword,
  });
}
