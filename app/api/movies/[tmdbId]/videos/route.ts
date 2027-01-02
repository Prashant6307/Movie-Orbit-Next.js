
import { fetchFromTMDB } from "@/lib/tmdb"
import { NextResponse } from "next/server"

export async function GET(
    _req: Request,
    { params }: { params: Promise<{ tmdbId: string }> }
) {
    try {
        const { tmdbId } = await params
        const id = Number(tmdbId)

        if (!Number.isInteger(id) || id <= 0) {
            return NextResponse.json(
                { success: false, message: "Invalid movie ID" },
                { status: 400 }
            )
        }

        const data = await fetchFromTMDB(
            `https://api.themoviedb.org/3/movie/${id}/videos`
        )

        return NextResponse.json({ success: true, data })
    } catch (error) {
        console.error("Error fetching movie videos:", error)

        return NextResponse.json(
            { success: false, message: "Unable to fetch movie videos" },
            { status: 500 }
        )
    }
}
