import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function DELETE(req: Request, { params }: { params: Promise<{ favoriteId: string }> }) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
        }

        const { favoriteId } = await params
        const favoriteIdNumber = Number(favoriteId)

        if (!Number.isInteger(favoriteIdNumber) || favoriteIdNumber <= 0) {
            return NextResponse.json({ success: false, message: "Invalid Id" }, { status: 400 })
        }

        const user = await prisma.user.findUnique({
            where: { clerkId: userId }
        })
        if (!user) {
            return NextResponse.json({ success: false, message: "User not found" }, { status: 404 })
        }

        const userFavorites = await prisma.favorite.findFirst({
            where: {
                id: favoriteIdNumber,
                userId: user.id
            }
        })
        if(!userFavorites){
            return NextResponse.json({success: false, message: "User favorites not found" },{status:404})
        }

        await prisma.favorite.delete({
            where:{id: favoriteIdNumber}
        })

        return NextResponse.json({success: true, message: "Favorites removed successfully"}, { status: 200 })
    } catch (error) {
        console.log("Error in deleting favorites", error);
        return NextResponse.json({ success: false, message: "Error in removing favorites" }, { status: 500 })

    }
}