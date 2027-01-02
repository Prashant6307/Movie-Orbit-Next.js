
import { fetchFromTMDB } from "@/lib/tmdb";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const url = new URL(req.url);

        const query = url.searchParams.get("page");
        const genreQuery = url.searchParams.get("with_genres");

        const page = query === null ? 1 : Number(query);

        // Validate page
        if (!Number.isInteger(page) || page <= 0) {
            return NextResponse.json(
                { success: false, message: "Invalid page value" },
                { status: 400 }
            );
        }

        // Build TMDB discover URL
        const discoverUrl = new URL(
            "https://api.themoviedb.org/3/discover/movie"
        );

        discoverUrl.searchParams.set("page", String(page));

        // Validate genre only when provided
        if (genreQuery !== null) {
            const genreQueryNumber = Number(genreQuery);

            if (
                !Number.isInteger(genreQueryNumber) ||
                genreQueryNumber <= 0
            ) {
                return NextResponse.json(
                    { success: false, message: "Invalid genre value" },
                    { status: 400 }
                );
            }

            discoverUrl.searchParams.set(
                "with_genres",
                String(genreQueryNumber)
            );
        }

        const data = await fetchFromTMDB(discoverUrl.toString());

        return NextResponse.json(
            { success: true, data },
            { status: 200 }
        );

    } catch (error) {
        console.error("Error fetching discover movies:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Error fetching discover movies"
            },
            { status: 500 }
        );
    }
}
