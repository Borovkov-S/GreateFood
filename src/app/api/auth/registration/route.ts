import { users } from "@/drizzle/schema";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json(
      { success: false, error: "Invalid DATA" },
      { status: 401 }
    );
  }

  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync(password, salt);
  const currentuser = { email, password: hash };

  const [user] = await db.insert(users).values(currentuser).returning();
  const userWithoutPassword = {
    id: user.id,
    nickname: user.nickname,
    email: user.email,
  };

  console.log(userWithoutPassword);

  return NextResponse.json({
    success: true,
    data: userWithoutPassword,
  });
}
