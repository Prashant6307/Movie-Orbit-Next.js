
"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import GenreFilter from "@/components/movies/GenreFilter"
import TVCard from "@/components/tv/TVCard"
import type { TVShow, PopularTVResponse } from "@/types/tv"

export default function TVPageContent() {
    const router = useRouter()
    const searchParams = useSearchParams()

    const genreParam = searchParams.get("genre")
    const parsedGenre = genreParam ? Number(genreParam) : null

    const validGenre =
        parsedGenre !== null &&
        Number.isInteger(parsedGenre) &&
        parsedGenre > 0
            ? parsedGenre
            : null

    const [selectedGenre, setSelectedGenre] = useState<number | null>(validGenre)
    const [shows, setShows] = useState<TVShow[]>([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    // Keep selected genre synchronized with URL changes
    useEffect(() => {
        setSelectedGenre(validGenre)
        setPage(1)
    }, [validGenre])

    // Fetch TV shows
    const fetchShows = useCallback(async (signal: AbortSignal) => {
        try {
            setLoading(true)
            setError("")

            const params = new URLSearchParams({
                page: String(page),
            })

            if (selectedGenre !== null) {
                params.set("with_genres", String(selectedGenre))
            }

            const response = await fetch(
                `/api/tv/discover?${params.toString()}`,
                { signal }
            )

            if (!response.ok) {
                throw new Error("Failed to fetch TV shows")
            }

            const result: PopularTVResponse = await response.json()

            if (!result.success) {
                throw new Error("Unable to load TV shows")
            }

            setShows(result.data.results)
            setTotalPages(result.data.total_pages)
        } catch (error) {
            if (error instanceof Error && error.name !== "AbortError") {
                console.error("Failed to fetch TV shows:", error)
                setError(error.message)
            }
        } finally {
            if (!signal.aborted) {
                setLoading(false)
            }
        }
    }, [page, selectedGenre])

    useEffect(() => {
        const controller = new AbortController()

        fetchShows(controller.signal)

        return () => controller.abort()
    }, [fetchShows])

    // Update selected genre and URL
    const handleGenreChange = (genreId: number | null) => {
        setSelectedGenre(genreId)
        setPage(1)

        const params = new URLSearchParams(searchParams.toString())

        if (genreId === null) {
            params.delete("genre")
        } else {
            params.set("genre", String(genreId))
        }

        const query = params.toString()

        router.replace(query ? `/tv?${query}` : "/tv", {
            scroll: false,
        })
    }

    return (
        <main className="min-h-screen bg-background px-6 pb-20 pt-32 sm:px-12 lg:px-20">

            {/* Page heading */}
            <div className="mb-10">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                    Explore the universe of television
                </p>

                <h1 className="text-4xl font-bold sm:text-5xl">
                    TV Shows
                </h1>

                <p className="mt-3 max-w-2xl text-muted">
                    Discover popular series, explore different genres,
                    and find your next binge-worthy show.
                </p>
            </div>

            {/* Genre filter */}
            <section className="mb-10">
                <h2 className="mb-4 text-lg font-semibold">
                    Browse by Genre
                </h2>

                <GenreFilter
                    selectedGenre={selectedGenre}
                    onGenreChange={handleGenreChange}
                    endpoint="/api/genres/tv"
                />
            </section>

            {/* TV shows */}
            <section>
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold">
                        {selectedGenre ? "Filtered TV Shows" : "Explore TV Shows"}
                    </h2>

                    {!loading && (
                        <p className="text-sm text-muted">
                            Page {page} of {totalPages}
                        </p>
                    )}
                </div>

                {loading ? (
                    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {Array.from({ length: 12 }).map((_, index) => (
                            <div
                                key={index}
                                className="aspect-2/3 animate-pulse rounded-xl bg-surface"
                            />
                        ))}
                    </div>
                ) : error ? (
                    <div className="py-16 text-center">
                        <p className="text-red-400">{error}</p>
                        <button
                            onClick={() => setPage(page)}
                            className="mt-4 rounded-lg bg-primary px-5 py-2 text-white"
                        >
                            Try Again
                        </button>
                    </div>
                ) : shows.length === 0 ? (
                    <div className="py-16 text-center text-muted">
                        No TV shows found for this genre.
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {shows.map((show) => (
                            <TVCard key={show.id} show={show} />
                        ))}
                    </div>
                )}
            </section>

            {/* Pagination */}
            {!loading && !error && totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-5">
                    <button
                        disabled={page === 1}
                        onClick={() => {
                            setPage((current) => current - 1)
                            window.scrollTo({ top: 0, behavior: "smooth" })
                        }}
                        className="rounded-lg border border-border px-5 py-2.5 text-sm transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Previous
                    </button>

                    <span className="text-sm text-muted">
                        {page} / {totalPages}
                    </span>

                    <button
                        disabled={page >= totalPages}
                        onClick={() => {
                            setPage((current) => current + 1)
                            window.scrollTo({ top: 0, behavior: "smooth" })
                        }}
                        className="rounded-lg border border-border px-5 py-2.5 text-sm transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            )}
        </main>
    )
}
