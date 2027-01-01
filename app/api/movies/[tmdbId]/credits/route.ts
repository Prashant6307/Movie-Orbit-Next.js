import { fetchFromTMDB } from "@/lib/tmdb"
import { NextResponse } from "next/server"

export async function GET(_req: Request, {params}:{params: Promise<{tmdbId: string}>}) {
    try {
        const {tmdbId} = await params

        const movieIdNumber = Number(tmdbId)

        if(!Number.isInteger(movieIdNumber) || movieIdNumber <=0 ){
            return NextResponse.json({success:false, message:"Invalid movie id"},{status:400})
        }

        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/movie/${movieIdNumber}/credits`)

        return NextResponse.json({success:true, data},{status:200})
    } catch (error) {
        console.log("Error in fetching credits ", error)
        return NextResponse.json({success:false, message:"Unable to fetch credits"}, {status:500})
    }
}