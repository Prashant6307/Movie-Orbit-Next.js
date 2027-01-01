import { fetchFromTMDB } from "@/lib/tmdb";
import { NextResponse } from "next/server";

export async function GET(_req:Request, {params}:{params : Promise<{tmdbId:string}>}) {
    try {
        const {tmdbId} = await params

        const tmdbIdNumber = Number(tmdbId)

        if (!Number.isInteger(tmdbIdNumber) || tmdbIdNumber <=0) {
            return NextResponse.json({success:false, message:"Invalid Id for trailer video"},{status:400})
        }

        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${tmdbIdNumber}/videos`)

        return NextResponse.json({success:true, data}, {status:200})
    } catch (error) {
        console.log("Error in fetching the trailer video", error);
        return NextResponse.json({success:false, message:"Unable to fetch trailer video"}, {status:500})
    }
}