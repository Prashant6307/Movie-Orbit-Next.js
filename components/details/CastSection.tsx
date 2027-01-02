
"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Users, ChevronLeft, ChevronRight } from "lucide-react"

interface CastMember {
    id: number
    name: string
    character: string
    profile_path: string | null
}

interface CreditsResponse {
    success: boolean
    data: {
        cast: CastMember[]
    }
}

interface CastSectionProps {
    movieId: number
    mediaType: "movie" | "tv"
}

export default function CastSection({ movieId, mediaType }: CastSectionProps) {
    const [cast, setCast] = useState<CastMember[]>([])
    const [loading, setLoading] = useState(true)

    const scrollRef = useRef<HTMLDivElement>(null)

    const scrollCast = (direction: "left" | "right") => {
        if (!scrollRef.current) return

        scrollRef.current.scrollBy({
            left: direction === "left" ? -500 : 500,
            behavior: "smooth",
        })
    }

    useEffect(() => {
        const controller = new AbortController()

        const fetchCast = async () => {
            try {
                setLoading(true)

                const response = await fetch(
                    mediaType === "movie"
                        ? `/api/movies/${movieId}/credits`
                        : `/api/tv/${movieId}/credits`,
                    { signal: controller.signal }
                )

                if (!response.ok) {
                    throw new Error("Failed to fetch cast")
                }

                const result: CreditsResponse = await response.json()

                if (result.success) {
                    setCast(result.data.cast.slice(0, 15))
                }
            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name !== "AbortError"
                ) {
                    console.error("Cast fetching error:", error)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchCast()

        return () => controller.abort()
    }, [movieId])

    if (loading) {
        return (
            <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 lg:px-20">
                <div className="mb-6 h-8 w-40 animate-pulse rounded bg-surface" />

                <div className="flex gap-5 overflow-hidden">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="w-36 shrink-0">
                            <div className="aspect-3/4 animate-pulse rounded-xl bg-surface" />
                            <div className="mt-3 h-4 animate-pulse rounded bg-surface" />
                        </div>
                    ))}
                </div>
            </section>
        )
    }

    if (cast.length === 0) return null

    return (
        <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 lg:px-20">

            {/* Heading */}
            <div className="mb-7 flex items-center gap-3">
                <Users className="text-accent" size={24} />

                <div>
                    <h2 className="text-2xl font-bold">
                        Top Cast
                    </h2>

                    <p className="mt-1 text-sm text-muted">
                        Meet the people behind the characters
                    </p>
                </div>
            </div>

            {/* Carousel */}
            <div className="group relative">

                {/* Left Arrow */}
                <button
                    onClick={() => scrollCast("left")}
                    aria-label="Scroll cast left"
                    className="absolute left-2 top-[40%] z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/80 p-3 text-white shadow-lg transition hover:bg-primary"
                >
                    <ChevronLeft size={22} />
                </button>

                {/* Cast Cards */}
                <div
                    ref={scrollRef}
                    className="scrollbar-hide flex gap-5 overflow-x-auto scroll-smooth px-1 pb-4"
                >
                    {cast.map((member) => (
                        <div
                            key={member.id}
                            className="group/card w-36 shrink-0 sm:w-40"
                        >
                            <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-surface">
                                {member.profile_path ? (
                                    <Image
                                        src={`https://image.tmdb.org/t/p/w342${member.profile_path}`}
                                        alt={member.name}
                                        fill
                                        unoptimized
                                        sizes="160px"
                                        className="object-cover transition duration-500 group-hover/card:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full flex-col items-center justify-center gap-2 text-muted">
                                        <Users size={30} />
                                        <span className="text-xs">
                                            No image
                                        </span>
                                    </div>
                                )}
                            </div>

                            <h3 className="mt-3 truncate text-sm font-semibold text-white">
                                {member.name}
                            </h3>

                            <p className="mt-1 truncate text-xs text-muted">
                                {member.character || "Unknown character"}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Right Arrow */}
                <button
                    onClick={() => scrollCast("right")}
                    aria-label="Scroll cast right"
                    className="absolute right-2 top-[40%] z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/80 p-3 text-white shadow-lg transition hover:bg-primary"
                >
                    <ChevronRight size={22} />
                </button>

            </div>
        </section>
    )
}
