
import { NextResponse } from "next/server";
import { syncUser } from "@/lib/sync-user";

export async function GET() {
  try {
    const user = await syncUser();

    return NextResponse.json({
      success: true,
      message: "User synchronized successfully",
      user: {
        id: user.id,
        clerkId: user.clerkId,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("User sync failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "User synchronization failed",
      },
      { status: 500 }
    );
  }
}
