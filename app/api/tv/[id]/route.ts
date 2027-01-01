import { fetchFromTMDB } from "@/lib/tmdb";
import { NextResponse } from "next/server";

export async function GET(_req: Request,{params}:{params : Promise<{id:string}>}) {

    try {
        const {id} = await params
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${id}`)
        return NextResponse.json({ success: true, data: data }, { status: 200 })
    } catch (error) {
        console.log("Error in fetching shows ", error);
        return NextResponse.json({ success: false, message: "Error to fetch shows" }, { status: 500 })
    }
}