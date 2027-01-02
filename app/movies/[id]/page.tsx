"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CalendarDays, Clock3, Play, Star } from "lucide-react"
import TrailerModal from "@/components/details/TrailerModal"
import CastSection from "@/components/details/CastSection"
import SimilarSection from "@/components/details/SimilarSection"
import CommentsSection from "@/components/details/CommentsSection"
import CollectionActions from "@/components/details/CollectionActions"

interface MovieDetails {
    id: number
    title: string
    tagline: string
    overview: string
    poster_path: string | null
    backdrop_path: string | null
    release_date: string
    runtime: number | null
    vote_average: number
    vote_count: number
    genres: {
        id: number
        name: string
    }[]
    status: string
    original_language: string
}

interface MovieDetailsResponse {
    success: boolean
    data: MovieDetails
}

export default function MovieDetailsPage() {
    const params = useParams<{ id: string }>()
    const movieId = params.id

    const [movie, setMovie] = useState<MovieDetails | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [isTrailerOpen, setIsTrailerOpen] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        const fetchMovieDetails = async () => {
            try {
                setLoading(true)
                setError("")

                const response = await fetch(
                    `/api/movies/${movieId}`,
                    { signal: controller.signal }
                )

                if (!response.ok) {
                    throw new Error("Failed to fetch movie details")
                }

                const result: MovieDetailsResponse = await response.json()

                if (!result.success) {
                    throw new Error("Unable to load movie details")
                }

                setMovie(result.data)
            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name !== "AbortError"
                ) {
                    console.error("Movie details error:", error)
                    setError(error.message)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchMovieDetails()

        return () => controller.abort()
    }, [movieId])

    if (loading) {
        return (
            <main className="min-h-screen px-6 pb-20 pt-32 sm:px-12 lg:px-20">
                <div className="h-112.5 animate-pulse rounded-2xl bg-surface" />
                <div className="mt-8 h-8 w-1/2 animate-pulse rounded bg-surface" />
                <div className="mt-4 h-4 w-full animate-pulse rounded bg-surface" />
                <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-surface" />
            </main>
        )
    }

    if (error || !movie) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
                <h1 className="text-3xl font-bold">
                    Movie Not Found
                </h1>

                <p className="mt-3 text-muted">
                    {error || "Unable to find this movie."}
                </p>

                <Link
                    href="/movies"
                    className="mt-6 rounded-lg bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary/80"
                >
                    Explore Movies
                </Link>
            </main>
        )
    }

    const releaseYear = movie.release_date
        ? movie.release_date.slice(0, 4)
        : "Release date unavailable"

    const formattedRuntime = movie.runtime
        ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
        : "Runtime unavailable"

    return (
        <main className="min-h-screen bg-background pb-20">

            {/* Hero Section */}
            <section className="relative min-h-162.5 overflow-hidden">

                {/* Backdrop */}
                {movie.backdrop_path && (
                    <Image
                        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                        alt={movie.title}
                        fill
                        priority
                        unoptimized
                        className="object-cover object-center"
                    />
                )}

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/30" />
                <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/30" />

                <div className="relative z-10 mx-auto flex min-h-162.5 max-w-7xl items-center px-6 py-32 sm:px-12 lg:px-20">

                    <div className="grid w-full items-center gap-10 md:grid-cols-[280px_1fr] lg:gap-16">

                        {/* Poster */}
                        <div className="relative mx-auto aspect-2/3 w-full max-w-70 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50">
                            {movie.poster_path ? (
                                <Image
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    fill
                                    unoptimized
                                    priority
                                    className="object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center bg-surface text-muted">
                                    No poster available
                                </div>
                            )}
                        </div>

                        {/* Movie Information */}
                        <div className="max-w-3xl">

                            <Link
                                href="/movies"
                                className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition hover:text-white"
                            >
                                <ArrowLeft size={16} />
                                Back to Movies
                            </Link>

                            <div className="mb-4 flex flex-wrap gap-2">
                                {movie.genres?.map((genre) => (
                                    <span
                                        key={genre.id}
                                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                                    >
                                        {genre.name}
                                    </span>
                                ))}
                            </div>

                            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                                {movie.title}
                            </h1>

                            {movie.tagline && (
                                <p className="mt-4 text-lg italic text-accent">
                                    {movie.tagline}
                                </p>
                            )}

                            {/* Metadata */}
                            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-300">

                                <span className="flex items-center gap-2">
                                    <CalendarDays size={17} />
                                    {releaseYear}
                                </span>

                                <span className="flex items-center gap-2">
                                    <Clock3 size={17} />
                                    {formattedRuntime}
                                </span>

                                <span className="flex items-center gap-2">
                                    <Star
                                        size={17}
                                        className="fill-yellow-400 text-yellow-400"
                                    />
                                    <span className="font-semibold text-white">
                                        {movie.vote_average.toFixed(1)}
                                    </span>
                                    <span className="text-muted">
                                        ({movie.vote_count.toLocaleString()} votes)
                                    </span>
                                </span>

                            </div>

                            {/* Overview */}
                            <div className="mt-8">
                                <h2 className="mb-3 text-xl font-semibold">
                                    Overview
                                </h2>

                                <p className="max-w-2xl leading-8 text-gray-300">
                                    {movie.overview || "No overview available."}
                                </p>
                            </div>

                            <button
                                onClick={() => setIsTrailerOpen(true)}
                                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary/80"
                            >
                                <Play size={18} />
                                Watch Trailer
                            </button>

                            <div className="mt-4">
                            <CollectionActions
                                tmdbId={movie.id}
                                mediaType="movie"
                            />
                            </div>

                            {/* Additional Information */}
                            <div className="mt-8 flex flex-wrap gap-6 text-sm">
                                <div>
                                    <p className="text-muted">Status</p>
                                    <p className="mt-1 font-medium">
                                        {movie.status}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-muted">Language</p>
                                    <p className="mt-1 font-medium uppercase">
                                        {movie.original_language}
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
            <CastSection movieId={movie.id} mediaType="movie" />
            <SimilarSection movieId={movie.id} />
            <CommentsSection movieId={movie.id} mediaType="movie" />
            <TrailerModal
                movieId={movie.id}
                mediaType="movie"
                isOpen={isTrailerOpen}
                onClose={() => setIsTrailerOpen(false)}
            />
        </main>
    )
}
