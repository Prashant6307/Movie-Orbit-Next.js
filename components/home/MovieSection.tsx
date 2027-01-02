
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import MovieCard from "@/components/movies/MovieCard"
import type { Movie, TrendingMoviesResponse } from "@/types/movie"

interface MovieSectionProps {
    title: string
    subtitle: string
    endpoint: string
    viewAllHref?: string
}

const MovieSection = ({
    title,
    subtitle,
    endpoint,
    viewAllHref = "/movies",
}: MovieSectionProps) => {
    const [movies, setMovies] = useState<Movie[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const controller = new AbortController()

        const fetchMovies = async () => {
            setLoading(true)

            try {
                const response = await fetch(endpoint, {
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error(`Failed to fetch ${title}`)
                }

                const result: TrendingMoviesResponse = await response.json()

                if (!result.success) {
                    throw new Error(`Unable to load ${title}`)
                }

                setMovies(result.data.results)
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    console.error(error)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchMovies()

        return () => controller.abort()
    }, [endpoint, title])

    return (
        <section className="px-6 py-12 sm:px-12 lg:px-20">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                        {subtitle}
                    </p>

                    <h2 className="text-3xl font-bold sm:text-4xl">
                        {title}
                    </h2>
                </div>

                <Link
                    href={viewAllHref}
                    className="hidden items-center gap-2 text-sm text-accent transition hover:text-white sm:flex"
                >
                    View all <ArrowRight size={16} />
                </Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="aspect-[2/3] animate-pulse rounded-xl bg-surface"
                        />
                    ))}
                </div>
            ) : movies.length > 0 ? (
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                    {movies.slice(0, 12).map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            ) : (
                <p className="py-10 text-center text-muted">
                    Unable to load {title.toLowerCase()}.
                </p>
            )}
        </section>
    )
}

export default MovieSection
