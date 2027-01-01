import { fetchFromTMDB } from "@/lib/tmdb";
import { NextResponse } from "next/server";

export async function GET(req: Request,{params}:{params : Promise<{tmdbId:string}>}) {

    try {
        const {tmdbId} = await params
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${tmdbId}`)
        return NextResponse.json({ success: true, data: data }, { status: 200 })
    } catch (error) {
        console.log("Error in fetching movies ", error);
        return NextResponse.json({ success: false, message: "Error to fetch movies" }, { status: 500 })
    }
}