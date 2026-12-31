import prisma from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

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

        const userWatchlist = await prisma.watchlist.findMany({
            where: { userId: user.id }
        })

        return NextResponse.json({ success: true, totalItems: userWatchlist.length, watchlist: userWatchlist }, { status: 200 })

    } catch (error) {
        console.log("Error in fetching user watch list", error)

        return NextResponse.json({ success: false, message: "Error in fetching user watch list" }, { status: 400 })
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
            return NextResponse.json({ success: false, message: "Invalid movie/show id" }, { status: 400 })
        }

        if ((mediaType !== "movie") && (mediaType !== "tv")) {
            return NextResponse.json({ success: false, message: "Invalid media type" }, { status: 400 })
        }

        const userWatchlistExist = await prisma.watchlist.findUnique({
            where: {
                userId_tmdbId_mediaType: {
                    userId: user.id,
                    tmdbId: tmdbIdNumber,
                    mediaType: mediaType
                }
            }
        })

        if (userWatchlistExist) {
            return NextResponse.json({ success: false, message: "Already in watchlist" }, { status: 409 })
        }

        await prisma.watchlist.create({
            data: {
                userId: user.id,
                tmdbId: tmdbIdNumber,
                mediaType: mediaType
            }
        })

        return NextResponse.json({ success: true, message: "Added to watchlist" }, { status: 201 })

    } catch (error) {
        console.log("Error to save watchlist", error);
        return NextResponse.json({ success: false, message: "Unable to add this to watchlist" }, { status: 500 })
    }
}