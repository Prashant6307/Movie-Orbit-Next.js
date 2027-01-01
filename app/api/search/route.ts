import { fetchFromTMDB } from "@/lib/tmdb"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
    try {
        const url = new URL(req.url)
        const searchQuery = url.searchParams.get("query")?.trim()
        if (!searchQuery) {
            return NextResponse.json({ success: false, message: "Search query is required" }, { status: 400 })
        }
        const pageQuery = url.searchParams.get("page")

        const page = pageQuery === null ? 1 : Number(pageQuery)

        if (!Number.isInteger(page) || page <= 0) {
            return NextResponse.json(
                { success: false, message: "Invalid page value" },
                { status: 400 }
            )
        }
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(searchQuery)}&page=${page}`)

        return NextResponse.json({ success: true, data }, { status: 200 })

    } catch (error) {
        console.log("Error in searching query ", error)
        return NextResponse.json({ success: false, message: "Failed to search the query" }, { status: 500 })
    }
}