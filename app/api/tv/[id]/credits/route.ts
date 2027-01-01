import { fetchFromTMDB } from "@/lib/tmdb"
import { NextResponse } from "next/server"

export async function GET(_req: Request, {params}:{params: Promise<{id: string}>}) {
    try {
        const {id} = await params

        const tvIdNumber = Number(id)

        if(!Number.isInteger(tvIdNumber) || tvIdNumber <=0 ){
            return NextResponse.json({success:false, message:"Invalid TV show id"},{status:400})
        }

        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${tvIdNumber}/credits`)

        return NextResponse.json({success:true, data},{status:200})
    } catch (error) {
        console.log("Error in fetching credits ", error)
        return NextResponse.json({success:false, message:"Unable to fetch credits"}, {status:500})
    }
}