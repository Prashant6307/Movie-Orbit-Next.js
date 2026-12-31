import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await prisma.$connect();

    const users = await prisma.user.count();

    return NextResponse.json({
      success: true,
      message: "Database connected successfully",
      totalUsers: users,
    });
  } catch (error) {
    console.dir(error, { depth: null });

    return NextResponse.json(
      {
        success: false,
        message: "Database connection failed",
      },
      { status: 500 }
    );
  }
}