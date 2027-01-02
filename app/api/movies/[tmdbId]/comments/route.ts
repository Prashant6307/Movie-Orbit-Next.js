import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export async function GET(
	req: Request,
	{ params }: { params: Promise<{ tmdbId: string }> }
) {
	try {
		// Get dynamic route parameter
		const { tmdbId } = await params;
		const movieId = Number(tmdbId);

		if (!Number.isSafeInteger(movieId) || movieId <= 0) {
			return NextResponse.json(
				{ success: false, message: "Invalid movie ID" },
				{ status: 400 }
			);
		}

		// Get media type from query parameters
		const { searchParams } = new URL(req.url);
		const mediaType = searchParams.get("mediaType");

		if (!mediaType || !["movie", "tv"].includes(mediaType)) {
			return NextResponse.json(
				{ success: false, message: "Invalid media type" },
				{ status: 400 }
			);
		}

		// Fetch comments from database
		const comments = await prisma.comment.findMany({
			where: {
				tmdbId: movieId,
				mediaType,
			},
			include: {
				user: {
					select: {
						username: true,
						imageUrl: true,
						clerkId: true,
					},
				},
			},
			orderBy: {
				createdAt: "desc",
			},
		});

		// Return comments
		return NextResponse.json({
			success: true,
			totalComments: comments.length,
			comments,
		});

	} catch (error) {
		console.error("Fetch comments failed:", error);

		return NextResponse.json(
			{ success: false, message: "Failed to fetch comments" },
			{ status: 500 }
		);
	}
}


export async function POST(req: Request, { params }: { params: Promise<{ tmdbId: string }> }) {
	try {
		const { userId } = await auth();

		if (!userId) {
			return NextResponse.json({ success: false, message: "Failed to get user Id" },
				{ status: 401 })
		}

		const user = await prisma.user.findUnique({
			where: { clerkId: userId },
		});

		if (!user) {
			return NextResponse.json({ success: false, message: "User not found" },
				{ status: 404 })
		}

		const body = await req.json()

		const content = body.content

		if (typeof content !== "string" || content.trim().length <= 0) {
			return NextResponse.json({ success: false, message: "Comment cannot  be empty" },
				{ status: 400 })
		}

		if (content.trim().length > 1000) {
			return NextResponse.json({ success: false, message: "Comment cannot exceed 1000 characters" }, { status: 400 })
		}

		const { tmdbId } = await params
		const movieId = Number(tmdbId)

		if (!Number.isInteger(movieId) || movieId <= 0) {
			return NextResponse.json({ success: false, message: "The movie/show id is not valid" }, { status: 400 })
		}

		const url = new URL(req.url)
		const mediaType = url.searchParams.get("mediaType")

		if (mediaType !== "movie" && mediaType !== "tv") {
			return NextResponse.json({ success: false, message: "Invalid media type" }, { status: 400 })
		}

		const comments = await prisma.comment.create({
			data: {
				content: content.trim(),
				tmdbId: movieId,
				mediaType: mediaType,
				userId: user.id,
			},

		});

		return NextResponse.json({ success: true, message: "Comment posted successfully", comment: comments }, { status: 201 })

	} catch (error) {
		console.error("Fetch comments failed:", error);
		console.dir(error, { depth: null });
		return NextResponse.json(
			{
				success: false,
				message: error instanceof Error ? error.message : "Unknown error",
			},
			{ status: 500 }
		);
	}
}