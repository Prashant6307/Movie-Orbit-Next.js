import { fetchFromTMDB } from "@/lib/tmdb";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        
        const data = await fetchFromTMDB("https://api.themoviedb.org/3/genre/tv/list")
        return NextResponse.json({ success: true, data: data }, { status: 200 })
    } catch (error) {
        console.log("Error in fetching tv genre list", error);
        return NextResponse.json({ success: false, message: "Error to fetch tv genre list" }, { status: 500 })
    }
}