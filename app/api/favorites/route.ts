import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
        }

        const user = await prisma.user.findUnique({
            where: { clerkId: userId }
        })

        if (!user) {
            return NextResponse.json({ success: false, message: "User not found" }, { status: 404 })
        }

        const userFavorites = await prisma.favorite.findMany({
            where: { userId: user.id },
        });

        return NextResponse.json({
            success: true,
            favorites: userFavorites,
            totalFavorites: userFavorites.length
        })
    } catch (error) {
        console.log("Error in fetching favorites", error)
        return NextResponse.json({ success: false, message: "Unable to fetch favorites" }, { status: 500 })
    }
}

export async function POST(req: Request) {

    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
        }

        const user = await prisma.user.findUnique({
            where: { clerkId: userId }
        })

        if (!user) {
            return NextResponse.json({ success: false, message: "User not found" }, { status: 404 })
        }

        const { tmdbId, mediaType } = await req.json()

        const tmdbIdNumber = Number(tmdbId)
        if (!Number.isInteger(tmdbIdNumber) || tmdbIdNumber <= 0) {
            return NextResponse.json({ success: false, message: "Invalid id" }, { status: 400 })
        }

        if (mediaType !== "movie" && mediaType !== "tv") {
            return NextResponse.json({ success: false, message: "Invalid media type" }, { status: 400 })
        }

        const userFavorites = await prisma.favorite.findUnique({
            where: {
                userId_tmdbId_mediaType: {
                    userId: user.id,
                    tmdbId: tmdbIdNumber,
                    mediaType: mediaType
                }
            }
        })
        if (userFavorites) {
            return NextResponse.json({ success: false, message: "Already added to favorites" }, { status: 409 })
        }

        await prisma.favorite.create({
            data: {
                userId: user.id,
                tmdbId: tmdbIdNumber,
                mediaType: mediaType
            }
        })

        return NextResponse.json({success: true, message:"Added to favorites successfully"}, {status:201})
    } catch (error) {
        console.log("Error in adding favorites", error);
        return NextResponse.json({ success: false, message: "Error in adding to favorites" }, { status: 500 })
    }
}