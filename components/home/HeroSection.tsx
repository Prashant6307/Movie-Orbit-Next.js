
"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { ChevronLeft, ChevronRight, Play, Star } from "lucide-react"

import type { Movie, TrendingMoviesResponse } from "@/types/movie"

const HeroSection = () => {
    const [movies, setMovies] = useState<Movie[]>([])
    const [currentIndex, setCurrentIndex] = useState(0)
    const [loading, setLoading] = useState(true)

    // Fetch trending movies
    useEffect(() => {
        const controller = new AbortController()

        const fetchTrendingMovies = async () => {
            try {
                const response = await fetch("/api/movies/trending", {
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error("Failed to fetch trending movies")
                }

                const result: TrendingMoviesResponse = await response.json()

                if (!result.success) {
                    throw new Error("Trending movies request failed")
                }

                setMovies(result.data.results)
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    console.error("Error fetching trending movies:", error)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchTrendingMovies()

        return () => controller.abort()
    }, [])

    // Automatically rotate slides
    useEffect(() => {
        if (movies.length <= 1) return

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length)
        }, 6000)

        return () => clearInterval(interval)
    }, [movies])

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length)
    }

    const previousSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? movies.length - 1 : prevIndex - 1
        )
    }

    const currentMovie = movies[currentIndex]

    return (
        <section className="relative min-h-[90vh] overflow-hidden bg-background">

            {loading ? (
                <div className="flex min-h-[90vh] items-center justify-center">
                    <p className="text-muted animate-pulse">
                        Loading movies...
                    </p>
                </div>
            ) : movies.length > 0 && currentMovie ? (
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentMovie.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0"
                    >
                        {/* Background image */}
                        {currentMovie.backdrop_path && (
                            <Image
                                src={`https://image.tmdb.org/t/p/original${currentMovie.backdrop_path}`}
                                alt={currentMovie.title}
                                fill
                                priority
                                unoptimized
                                className="object-cover object-center"
                            />
                        )}

                        {/* Cinematic overlays */}
                        <div className="absolute inset-0 `bg-linear-to-r from-[#09090F] via-[#09090F]/80 to-transparent" />
                        <div className="absolute inset-0 bg-linear-to-t from-[#09090F] via-transparent to-[#09090F]/30" />
                    </motion.div>
                </AnimatePresence>
            ) : (
                <div className="flex min-h-[90vh] items-center justify-center">
                    <p className="text-muted">No movies available.</p>
                </div>
            )}

            {!loading && currentMovie && (
                <div className="relative z-10 flex min-h-[90vh] items-center px-6 py-24 sm:px-12 lg:px-20">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentMovie.id}
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.6 }}
                            className="max-w-2xl"
                        >
                            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
                                Trending Now
                            </p>

                            <h1 className="mb-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                                {currentMovie.title}
                            </h1>

                            <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-gray-300">
                                <span className="flex items-center gap-1 text-yellow-400">
                                    <Star size={16} fill="currentColor" />
                                    {currentMovie.vote_average.toFixed(1)}
                                </span>

                                <span>
                                    {currentMovie.release_date
                                        ? currentMovie.release_date.slice(0, 4)
                                        : "Release date unavailable"}
                                </span>

                                <span className="rounded-full border border-white/20 px-3 py-1">
                                    Movie
                                </span>
                            </div>

                            <p className="mb-8 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
                                {currentMovie.overview || "Discover this trending movie on Movie Orbit."}
                            </p>

                            <div className="flex flex-wrap items-center gap-4">
                                <Link
                                    href={`/movies/${currentMovie.id}`}
                                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-purple-600"
                                >
                                    <Play size={18} fill="currentColor" />
                                    Explore Movie
                                </Link>

                                <Link
                                    href={`/movies/${currentMovie.id}`}
                                    className="rounded-lg border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                                >
                                    View Details
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            )}

            {/* Slider controls */}
            {!loading && movies.length > 1 && (
                <div className="absolute bottom-8 right-6 z-20 flex items-center gap-4 sm:right-12 lg:right-20">
                    <span className="text-sm text-gray-300">
                        {String(currentIndex + 1).padStart(2, "0")} / {String(movies.length).padStart(2, "0")}
                    </span>

                    <button
                        onClick={previousSlide}
                        aria-label="Previous movie"
                        className="rounded-full border border-white/20 bg-black/30 p-3 text-white backdrop-blur-md transition hover:bg-primary"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <button
                        onClick={nextSlide}
                        aria-label="Next movie"
                        className="rounded-full border border-white/20 bg-black/30 p-3 text-white backdrop-blur-md transition hover:bg-primary"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            )}
        </section>
    )
}

export default HeroSection
