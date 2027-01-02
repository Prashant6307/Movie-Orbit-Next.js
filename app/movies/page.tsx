
"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"

import GenreFilter from "@/components/movies/GenreFilter"
import MovieGrid from "@/components/movies/MovieGrid"
import type { Movie, TrendingMoviesResponse } from "@/types/movie"

export default function MoviesPage() {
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
    const [movies, setMovies] = useState<Movie[]>([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [loading, setLoading] = useState(true)

    // Sync selected genre with URL (including browser navigation)
    useEffect(() => {
        setSelectedGenre(validGenre)
        setPage(1)
    }, [validGenre])

    // Update URL when genre changes
    const handleGenreChange = (genreId: number | null) => {
        setSelectedGenre(genreId)
        setPage(1)

        const params = new URLSearchParams(searchParams.toString())

        if (genreId !== null) {
            params.set("genre", String(genreId))
        } else {
            params.delete("genre")
        }

        router.replace(
            `/movies${params.toString() ? `?${params.toString()}` : ""}`,
            { scroll: false }
        )
    }

    // Fetch movies
    useEffect(() => {
        const controller = new AbortController()

        const fetchMovies = async () => {
            setLoading(true)

            try {
                const params = new URLSearchParams({
                    page: String(page),
                })

                if (selectedGenre !== null) {
                    params.set("with_genres", String(selectedGenre))
                }

                const response = await fetch(
                    `/api/movies/discover?${params.toString()}`,
                    { signal: controller.signal }
                )

                if (!response.ok) {
                    throw new Error(`Failed to fetch movies: ${response.status}`)
                }

                const result: TrendingMoviesResponse = await response.json()

                if (!result.success) {
                    throw new Error("Unable to load movies")
                }

                setMovies(result.data.results)
                setTotalPages(result.data.total_pages)
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    console.error("Error fetching movies:", error)
                    setMovies([])
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchMovies()

        return () => controller.abort()
    }, [selectedGenre, page])

    return (
        <main className="min-h-screen bg-background px-6 pb-20 pt-32 sm:px-12 lg:px-20">
            <div className="mb-10">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                    Explore the universe
                </p>

                <h1 className="text-4xl font-bold sm:text-6xl">
                    Discover Movies
                </h1>

                <p className="mt-4 max-w-xl text-muted">
                    Explore thousands of movies, from the latest releases
                    to timeless cinematic masterpieces.
                </p>
            </div>

            <div className="mb-10">
                <GenreFilter
                    selectedGenre={selectedGenre}
                    onGenreChange={handleGenreChange}
                />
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
            ) : movies.length > 0 ? (
                <>
                    <MovieGrid movies={movies} />

                    <div className="mt-12 flex items-center justify-center gap-6">
                        <button
                            disabled={page <= 1}
                            onClick={() => setPage((prev) => prev - 1)}
                            className="rounded-lg border border-white/10 px-5 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <span className="text-sm text-muted">
                            Page {page} of {totalPages}
                        </span>

                        <button
                            disabled={page >= totalPages}
                            onClick={() => setPage((prev) => prev + 1)}
                            className="rounded-lg border border-white/10 px-5 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </>
            ) : (
                <p className="py-16 text-center text-muted">
                    No movies found. Try selecting another genre.
                </p>
            )}
        </main>
    )
}
