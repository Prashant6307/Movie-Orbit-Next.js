import { fetchFromTMDB } from "@/lib/tmdb";
import { NextResponse } from "next/server";

export async function GET(_req:Request, {params}:{params : Promise<{id:string}>}) {
    try {
        const {id} = await params

        const idNumber = Number(id)

        if (!Number.isInteger(idNumber) || idNumber <=0) {
            return NextResponse.json({success:false, message:"Invalid Id for tv show"},{status:400})
        }

        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${idNumber}/watch/providers`)

        return NextResponse.json({success:true, data}, {status:200})
    } catch (error) {
        console.log("Error in fetching show providers", error);
        return NextResponse.json({success:false, message:"Unable to fetch show providers"}, {status:500})
    }
}