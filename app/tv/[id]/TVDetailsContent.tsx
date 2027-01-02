
"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import {
    ArrowLeft,
    CalendarDays,
    Clock3,
    Play,
    Star,
    Tv,
} from "lucide-react"

import TrailerModal from "@/components/details/TrailerModal"
import CommentsSection from "@/components/details/CommentsSection"
import CastSection from "@/components/details/CastSection"
import SimilarSection from "@/components/details/SimilarSection"
import CollectionActions from "@/components/details/CollectionActions"

interface TVDetails {
    id: number
    name: string
    tagline: string
    overview: string
    poster_path: string | null
    backdrop_path: string | null
    first_air_date: string
    episode_run_time: number[]
    vote_average: number
    vote_count: number
    genres: {
        id: number
        name: string
    }[]
    status: string
    original_language: string
    number_of_seasons: number
    number_of_episodes: number
}

interface TVDetailsResponse {
    success: boolean
    data: TVDetails
}

export default function TVDetailsPage() {
    const params = useParams<{ id: string }>()
    const tvId = params.id

    const [show, setShow] = useState<TVDetails | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [isTrailerOpen, setIsTrailerOpen] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        const fetchTVDetails = async () => {
            try {
                setLoading(true)
                setError("")

                const response = await fetch(
                    `/api/tv/${tvId}`,
                    { signal: controller.signal }
                )

                if (!response.ok) {
                    throw new Error("Failed to fetch TV show details")
                }

                const result: TVDetailsResponse = await response.json()

                if (!result.success) {
                    throw new Error("Unable to load TV show details")
                }

                setShow(result.data)
            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name !== "AbortError"
                ) {
                    console.error("TV details error:", error)
                    setError(error.message)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchTVDetails()

        return () => controller.abort()
    }, [tvId])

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

    if (error || !show) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
                <h1 className="text-3xl font-bold">
                    TV Show Not Found
                </h1>

                <p className="mt-3 text-muted">
                    {error || "Unable to find this TV show."}
                </p>

                <Link
                    href="/tv"
                    className="mt-6 rounded-lg bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary/80"
                >
                    Explore TV Shows
                </Link>
            </main>
        )
    }

    const firstAirYear = show.first_air_date
        ? show.first_air_date.slice(0, 4)
        : "Release date unavailable"

    const episodeRuntime = show.episode_run_time?.[0]
        ? `${show.episode_run_time[0]} min per episode`
        : "Runtime unavailable"

    return (
        <main className="min-h-screen bg-background pb-20">

            {/* Hero Section */}
            <section className="relative min-h-162.5 overflow-hidden">

                {/* Backdrop */}
                {show.backdrop_path && (
                    <Image
                        src={`https://image.tmdb.org/t/p/original${show.backdrop_path}`}
                        alt={show.name}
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

                            {show.poster_path ? (
                                <Image
                                    src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                                    alt={show.name}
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

                        {/* TV Information */}
                        <div className="max-w-3xl">

                            <Link
                                href="/tv"
                                className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition hover:text-white"
                            >
                                <ArrowLeft size={16} />
                                Back to TV Shows
                            </Link>

                            {/* Genres */}
                            <div className="mb-4 flex flex-wrap gap-2">
                                {show.genres?.map((genre) => (
                                    <span
                                        key={genre.id}
                                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                                    >
                                        {genre.name}
                                    </span>
                                ))}
                            </div>

                            {/* Title */}
                            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                                {show.name}
                            </h1>

                            {/* Tagline */}
                            {show.tagline && (
                                <p className="mt-4 text-lg italic text-accent">
                                    {show.tagline}
                                </p>
                            )}

                            {/* Metadata */}
                            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-300">

                                <span className="flex items-center gap-2">
                                    <CalendarDays size={17} />
                                    {firstAirYear}
                                </span>

                                <span className="flex items-center gap-2">
                                    <Clock3 size={17} />
                                    {episodeRuntime}
                                </span>

                                <span className="flex items-center gap-2">
                                    <Star
                                        size={17}
                                        className="fill-yellow-400 text-yellow-400"
                                    />

                                    <span className="font-semibold text-white">
                                        {show.vote_average.toFixed(1)}
                                    </span>

                                    <span className="text-muted">
                                        ({show.vote_count.toLocaleString()} votes)
                                    </span>
                                </span>

                            </div>

                            {/* Overview */}
                            <div className="mt-8">
                                <h2 className="mb-3 text-xl font-semibold">
                                    Overview
                                </h2>

                                <p className="max-w-2xl leading-8 text-gray-300">
                                    {show.overview || "No overview available."}
                                </p>
                            </div>

                            {/* Trailer */}
                            <button
                                onClick={() => setIsTrailerOpen(true)}
                                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary/80"
                            >
                                <Play size={18} />
                                Watch Trailer
                            </button>

                            <div className="mt-5">
                                <CollectionActions
                                    tmdbId={show.id}
                                    mediaType="tv"
                                />
                            </div>

                            {/* Additional Information */}
                            <div className="mt-8 flex flex-wrap gap-6 text-sm">

                                <div>
                                    <p className="text-muted">Status</p>
                                    <p className="mt-1 font-medium">
                                        {show.status}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-muted">Language</p>
                                    <p className="mt-1 font-medium uppercase">
                                        {show.original_language}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-muted">Seasons</p>
                                    <p className="mt-1 flex items-center gap-2 font-medium">
                                        <Tv size={15} />
                                        {show.number_of_seasons}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-muted">Episodes</p>
                                    <p className="mt-1 font-medium">
                                        {show.number_of_episodes}
                                    </p>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </section>

            <CastSection movieId={show.id} mediaType="tv" />

            <SimilarSection movieId={show.id} />

            {/* Comments */}
            <CommentsSection
                movieId={show.id}
                mediaType="tv"
            />

            {/* Trailer Modal */}
            <TrailerModal
                movieId={show.id}
                mediaType="tv"
                isOpen={isTrailerOpen}
                onClose={() => setIsTrailerOpen(false)}
            />

        </main>
    )
}
