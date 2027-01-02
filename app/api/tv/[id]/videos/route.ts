import { fetchFromTMDB } from "@/lib/tmdb"
import { NextResponse } from "next/server"

export async function GET(
    _req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        const tvId = Number(id)

        if (!Number.isInteger(tvId) || tvId <= 0) {
            return NextResponse.json(
                { success: false, message: "Invalid TV show ID" },
                { status: 400 }
            )
        }

        const data = await fetchFromTMDB(
            `https://api.themoviedb.org/3/tv/${tvId}/videos`
        )

        return NextResponse.json({ success: true, data })
    } catch (error) {
        console.error("Error fetching TV videos:", error)

        return NextResponse.json(
            { success: false, message: "Unable to fetch TV videos" },
            { status: 500 }
        )
    }
}
