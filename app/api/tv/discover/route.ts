import { fetchFromTMDB } from "@/lib/tmdb";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const url = new URL(req.url)
        const query = url.searchParams.get("page")
        const genreQuery = url.searchParams.get("with_genres")

        const page = query === null ? 1 : Number(query)

        if (!Number.isInteger(page) || page <= 0) {
            return NextResponse.json(
                { success: false, message: "Invalid page value" },
                { status: 400 }
            )
        }

        if (genreQuery === null) {
            return NextResponse.json({ success: false, message: "Invalid genre value" }, { status: 400 })
        }

        const genreQueryNumber = Number(genreQuery)

        if (!Number.isInteger(genreQueryNumber) || genreQueryNumber <= 0) {
            return NextResponse.json(
                { success: false, message: "Invalid genre value" },
                { status: 400 }
            )
        }

        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/discover/tv?with_genres=${genreQueryNumber}&page=${page}`)

        return NextResponse.json({ success: true, data: data }, { status: 200 })
    } catch (error) {
        console.log("Error in fetching discover tv shows ", error);
        return NextResponse.json({ success: false, message: "Error to fetch discover tv shows" }, { status: 500 })
    }
}