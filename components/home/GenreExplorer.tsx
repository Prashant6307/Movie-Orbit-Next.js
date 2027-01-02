
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

import type { Genre, GenreResponse } from "@/types/genre"

const GenreExplorer = () => {
    const [genres, setGenres] = useState<Genre[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const controller = new AbortController()

        const fetchGenres = async () => {
            try {
                const response = await fetch("/api/genres/movies", {
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error("Failed to fetch genres")
                }

                const result: GenreResponse = await response.json()

                if (!result.success) {
                    throw new Error("Unable to load genres")
                }

                setGenres(result.data.genres)
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    console.error("Error fetching genres:", error)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchGenres()

        return () => controller.abort()
    }, [])

    return (
        <section className="px-6 py-16 sm:px-12 lg:px-20">
            <div className="mb-8">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                    Find your next favorite
                </p>

                <h2 className="text-3xl font-bold sm:text-4xl">
                    Explore by Genre
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
                    From thrilling adventures to heartfelt stories,
                    explore movies that match your mood.
                </p>
            </div>

            {loading ? (
                <div className="flex flex-wrap gap-3">
                    {Array.from({ length: 12 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-12 w-28 animate-pulse rounded-full bg-surface"
                        />
                    ))}
                </div>
            ) : genres.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                    {genres.map((genre) => (
                        <Link
                            key={genre.id}
                            href={`/movies?genre=${genre.id}`}
                            className="rounded-full border border-white/10 bg-surface px-6 py-3 text-sm font-medium text-gray-300 transition duration-300 hover:border-primary hover:bg-primary hover:text-white"
                        >
                            {genre.name}
                        </Link>
                    ))}
                </div>
            ) : (
                <p className="text-muted">Unable to load genres.</p>
            )}
        </section>
    )
}

export default GenreExplorer
