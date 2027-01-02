
"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import Link from "next/link"

import TVCard from "@/components/tv/TVCard"
import type { TVShow, PopularTVResponse } from "@/types/tv"

interface TVCarouselProps {
    title: string
    subtitle: string
    endpoint: string
    viewAllHref?: string
}

const TVCarousel = ({
    title,
    subtitle,
    endpoint,
    viewAllHref = "/tv",
}: TVCarouselProps) => {
    const [shows, setShows] = useState<TVShow[]>([])
    const [loading, setLoading] = useState(true)
    const carouselRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const controller = new AbortController()

        const fetchShows = async () => {
            setLoading(true)

            try {
                const response = await fetch(endpoint, {
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error(`Failed to fetch ${title}`)
                }

                const result: PopularTVResponse = await response.json()

                if (!result.success) {
                    throw new Error(`Unable to load ${title}`)
                }

                setShows(result.data.results)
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

        fetchShows()

        return () => controller.abort()
    }, [endpoint, title])

    const scroll = (direction: "left" | "right") => {
        carouselRef.current?.scrollBy({
            left: direction === "left" ? -600 : 600,
            behavior: "smooth",
        })
    }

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
                        href={viewAllHref}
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
            ) : shows.length > 0 ? (
                <div
                    ref={carouselRef}
                    className="flex gap-5 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
                >
                    {shows.map((show) => (
                        <div
                            key={show.id}
                            className="w-37.5 flex-none sm:w-45"
                        >
                            <TVCard show={show} />
                        </div>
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

export default TVCarousel
