
"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Star, Film } from "lucide-react"

interface SimilarMovie {
    id: number
    title: string
    poster_path: string | null
    release_date: string
    vote_average: number
}

interface SimilarResponse {
    success: boolean
    data: {
        results: SimilarMovie[]
    }
}

interface SimilarSectionProps {
    movieId: number
}

export default function SimilarSection({ movieId }: SimilarSectionProps) {
    const [movies, setMovies] = useState<SimilarMovie[]>([])
    const [loading, setLoading] = useState(true)

    const scrollRef = useRef<HTMLDivElement>(null)

    const scrollMovies = (direction: "left" | "right") => {
        if (!scrollRef.current) return

        scrollRef.current.scrollBy({
            left: direction === "left" ? -600 : 600,
            behavior: "smooth",
        })
    }

    useEffect(() => {
        const controller = new AbortController()

        const fetchSimilarMovies = async () => {
            try {
                setLoading(true)

                const response = await fetch(
                    `/api/movies/${movieId}/similar`,
                    { signal: controller.signal }
                )

                if (!response.ok) {
                    throw new Error("Failed to fetch similar movies")
                }

                const result: SimilarResponse = await response.json()

                if (result.success) {
                    setMovies(result.data.results.slice(0, 15))
                }
            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name !== "AbortError"
                ) {
                    console.error("Similar movies error:", error)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchSimilarMovies()

        return () => controller.abort()
    }, [movieId])

    if (loading) {
        return (
            <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 lg:px-20">
                <div className="mb-6 h-8 w-52 animate-pulse rounded bg-surface" />

                <div className="flex gap-5 overflow-hidden">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="w-40 shrink-0">
                            <div className="aspect-2/3 animate-pulse rounded-xl bg-surface" />
                            <div className="mt-3 h-4 animate-pulse rounded bg-surface" />
                        </div>
                    ))}
                </div>
            </section>
        )
    }

    if (movies.length === 0) return null

    return (
        <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 lg:px-20">

            {/* Heading */}
            <div className="mb-7">
                <h2 className="text-2xl font-bold">
                    You May Also Like
                </h2>

                <p className="mt-2 text-sm text-muted">
                    More movies worth exploring
                </p>
            </div>

            {/* Carousel */}
            <div className="relative">

                {/* Left Arrow */}
                <button
                    onClick={() => scrollMovies("left")}
                    aria-label="Scroll movies left"
                    className="absolute left-2 top-[40%] z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/80 p-3 text-white shadow-lg transition hover:bg-primary"
                >
                    <ChevronLeft size={22} />
                </button>

                {/* Movie Cards */}
                <div
                    ref={scrollRef}
                    className="scrollbar-hide flex gap-5 overflow-x-auto scroll-smooth px-1 pb-4"
                >
                    {movies.map((movie) => (
                        <Link
                            key={movie.id}
                            href={`/movies/${movie.id}`}
                            className="group w-40 shrink-0"
                        >
                            <div className="relative aspect-2/3 overflow-hidden rounded-xl bg-surface">
                                {movie.poster_path ? (
                                    <Image
                                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                        alt={movie.title}
                                        fill
                                        unoptimized
                                        sizes="160px"
                                        className="object-cover transition duration-500 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="flex h-full flex-col items-center justify-center gap-2 text-muted">
                                        <Film size={30} />
                                        <span className="text-xs">
                                            No poster
                                        </span>
                                    </div>
                                )}

                                <div className="absolute left-2 top-2 flex items-center gap-1 rounded-md bg-black/80 px-2 py-1 text-xs font-semibold text-white">
                                    <Star
                                        size={12}
                                        className="fill-yellow-400 text-yellow-400"
                                    />
                                    {movie.vote_average.toFixed(1)}
                                </div>
                            </div>

                            <h3 className="mt-3 truncate text-sm font-semibold text-white transition group-hover:text-accent">
                                {movie.title}
                            </h3>

                            <p className="mt-1 text-xs text-muted">
                                {movie.release_date
                                    ? movie.release_date.slice(0, 4)
                                    : "Release year unavailable"}
                            </p>
                        </Link>
                    ))}
                </div>

                {/* Right Arrow */}
                <button
                    onClick={() => scrollMovies("right")}
                    aria-label="Scroll movies right"
                    className="absolute right-2 top-[40%] z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/80 p-3 text-white shadow-lg transition hover:bg-primary"
                >
                    <ChevronRight size={22} />
                </button>

            </div>
        </section>
    )
}
