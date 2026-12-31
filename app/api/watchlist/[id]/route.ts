import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
        }

        const { id } = await params

        const isIdNumber = Number(id)

        if (!Number.isInteger(isIdNumber) || isIdNumber <= 0) {
            return NextResponse.json({ success: false, message: "Invalid id" }, { status: 400 })
        }

        const user = await prisma.user.findUnique({
            where: { clerkId: userId }
        })

        if (!user) {
            return NextResponse.json({ success: false, message: "User not found" }, { status: 404 })
        }

        const userWatchlistItem = await prisma.watchlist.findFirst({
            where: {
                id: isIdNumber,
                userId: user.id
            }
        })

        if (!userWatchlistItem) {
            return NextResponse.json({ success: false, message: "Watchlist item not found" }, { status: 404 })
        }

        await prisma.watchlist.delete({
            where: {
                id: userWatchlistItem.id
            }
        })

        return NextResponse.json(
            { success: true, message: "Removed from watchlist" },
            { status: 200 }
        )
    } catch (error) {
        console.log("Error in removing watch list", error);
        return NextResponse.json({ success: false, message: "Error in removing watch list" }, { status: 500 })
    }
}