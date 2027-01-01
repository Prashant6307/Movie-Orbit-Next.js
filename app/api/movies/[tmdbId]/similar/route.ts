import { fetchFromTMDB } from "@/lib/tmdb";
import { NextResponse } from "next/server";

export async function GET(req: Request,{params}:{params: Promise<{tmdbId: string}>}) {
    try {
        const {tmdbId} = await params

        const movieIdNumber = Number(tmdbId)

        if(!Number.isInteger(movieIdNumber) || movieIdNumber <=0 ){
            return NextResponse.json({success:false, message:"Invalid movie id"},{status:400})
        }
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${movieIdNumber}/similar`)
        return NextResponse.json({ success: true, data: data }, { status: 200 })
    } catch (error) {
        console.log("Error in fetching similar movies ", error);
        return NextResponse.json({ success: false, message: "Error to fetch similar movies" }, { status: 500 })
    }
}