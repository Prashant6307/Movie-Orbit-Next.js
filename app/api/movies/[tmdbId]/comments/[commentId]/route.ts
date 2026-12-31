import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function DELETE(req: Request, { params }: { params: Promise<{ tmdbId: string, commentId: string }> }) {

    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
        }

        const { tmdbId, commentId } = await params

        const movieId = Number(tmdbId)
        const commentIdNumber = Number(commentId)

        if (!Number.isInteger(movieId) || movieId <= 0) {
            return NextResponse.json({ success: false, message: "Invalid movie/show id" }, { status: 400 })
        }
        if (!Number.isInteger(commentIdNumber) || commentIdNumber <= 0) {
            return NextResponse.json({ success: false, message: "Invalid comment id" }, { status: 400 })
        }

        const userComment = await prisma.comment.findFirst({
            where: {
                id: commentIdNumber,
                tmdbId: movieId,
                user: { clerkId: userId }
            }
        })

        if(!userComment){
            return NextResponse.json({success:false , message:"Comment not found"}, {status:404})
        }

        await prisma.comment.delete({
            where: { id: commentIdNumber }
        })

        return NextResponse.json({success:true, message:"Comment deleted successfully"}, {status:200})

    } catch (error) {
        console.log("Error in deleting the comment", error);

        return NextResponse.json({ success: false, message: "Failed to delete the comment" }, { status: 500 })
    }
}