import { fetchFromTMDB } from "@/lib/tmdb";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const url = new URL(req.url)
        const query = url.searchParams.get("page")

        const page = query === null ? 1 : Number(query)

        if (!Number.isInteger(page) || page <= 0) {
            return NextResponse.json(
                { success: false, message: "Invalid page value" },
                { status: 400 }
            )
        }
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/now_playing?page=${page}`)
        return NextResponse.json({ success: true, data: data }, { status: 200 })
    } catch (error) {
        console.log("Error in fetching now playing movies ", error);
        return NextResponse.json({ success: false, message: "Error to fetch now playing movies" }, { status: 500 })
    }
}