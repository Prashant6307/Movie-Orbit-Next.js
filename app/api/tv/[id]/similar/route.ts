import { fetchFromTMDB } from "@/lib/tmdb";
import { NextResponse } from "next/server";

export async function GET(_req: Request,{params}:{params: Promise<{id: string}>}) {
    try {
        const {id} = await params

        const showIdNumber = Number(id)

        if(!Number.isInteger(showIdNumber) || showIdNumber <=0 ){
            return NextResponse.json({success:false, message:"Invalid show id"},{status:400})
        }
        const data = await fetchFromTMDB(`https://api.themoviedb.org/3/tv/${showIdNumber}/similar`)
        return NextResponse.json({ success: true, data: data }, { status: 200 })
    } catch (error) {
        console.log("Error in fetching similar tv shows ", error);
        return NextResponse.json({ success: false, message: "Error to fetch similar tv shows" }, { status: 500 })
    }
}