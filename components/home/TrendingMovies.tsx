
"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"

import MovieCard from "@/components/movies/MovieCard"
import type { Movie, TrendingMoviesResponse } from "@/types/movie"

const TrendingMovies = () => {
    const [movies, setMovies] = useState<Movie[]>([])
    const [loading, setLoading] = useState(true)
    const carouselRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const fetchTrendingMovies = async () => {
            try {
                const response = await fetch("/api/movies/trending")

                if (!response.ok) {
                    throw new Error("Failed to fetch trending movies")
                }

                const result: TrendingMoviesResponse = await response.json()

                if (!result.success) {
                    throw new Error("Trending movies request failed")
                }

                setMovies(result.data.results)
            } catch (error) {
                console.error("Error fetching trending movies:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchTrendingMovies()
    }, [])

    const scroll = (direction: "left" | "right") => {
        if (!carouselRef.current) return

        carouselRef.current.scrollBy({
            left: direction === "left" ? -600 : 600,
            behavior: "smooth",
        })
    }

    return (
        <section className="px-6 py-16 sm:px-12 lg:px-20">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                        Explore what&apos;s popular
                    </p>

                    <h2 className="text-3xl font-bold sm:text-4xl">
                        Trending Movies
                    </h2>
                </div>

                <div className="hidden items-center gap-3 sm:flex">
                    <button
                        onClick={() => scroll("left")}
                        aria-label="Scroll left"
                        className="rounded-full border border-white/10 p-3 transition hover:bg-primary"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <button
                        onClick={() => scroll("right")}
                        aria-label="Scroll right"
                        className="rounded-full border border-white/10 p-3 transition hover:bg-primary"
                    >
                        <ChevronRight size={20} />
                    </button>

                    <Link
                        href="/movies"
                        className="ml-2 flex items-center gap-2 text-sm text-accent transition hover:text-white"
                    >
                        View all <ArrowRight size={16} />
                    </Link>
                </div>
            </div>

            {loading ? (
                <div className="flex gap-5 overflow-hidden">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="aspect-2/3 min-w-37.5 animate-pulse rounded-xl bg-surface sm:min-w-45"
                        />
                    ))}
                </div>
            ) : movies.length > 0 ? (
                <div
                    ref={carouselRef}
                    className="flex gap-5 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
                >
                    {movies.map((movie) => (
                        <div
                            key={movie.id}
                            className="w-37.5 flex-none sm:w-45"
                        >
                            <MovieCard movie={movie} />
                        </div>
                    ))}
                </div>
            ) : (
                <p className="py-10 text-center text-muted">
                    Unable to load trending movies.
                </p>
            )}
        </section>
    )
}

export default TrendingMovies
