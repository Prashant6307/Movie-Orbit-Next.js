
"use client"

import { useEffect, useState } from "react"
import { X, Play, LoaderCircle } from "lucide-react"

interface Trailer {
    id: string
    key: string
    name: string
    site: string
    type: string
    official: boolean
}

interface VideosResponse {
    success: boolean
    data: {
        results: Trailer[]
    }
    message?: string
}

interface TrailerModalProps {
    movieId: number
    mediaType: "movie" | "tv"
    isOpen: boolean
    onClose: () => void
}

export default function TrailerModal({
    movieId,
    mediaType,
    isOpen,
    onClose,
}: TrailerModalProps) {
    const [trailer, setTrailer] = useState<Trailer | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        if (!isOpen) return

        const controller = new AbortController()

        const fetchTrailer = async () => {
            try {
                setLoading(true)
                setError("")
                setTrailer(null)

                const apiUrl = mediaType === "movie"
                    ? `/api/movies/${movieId}/videos`
                    : `/api/tv/${movieId}/videos`

                const response = await fetch(apiUrl, {
                    signal: controller.signal,
                    cache: "no-store",
                })

                const contentType = response.headers.get("content-type")

                if (!contentType?.includes("application/json")) {
                    throw new Error(
                        `API returned an invalid response (${response.status}). Check route: ${apiUrl}`
                    )
                }

                const result: VideosResponse = await response.json()

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Failed to fetch trailer"
                    )
                }

                const videos = result.data?.results ?? []

                const youtubeVideos = videos.filter(
                    (video) => video.site === "YouTube" && video.key
                )

                const selectedTrailer =
                    youtubeVideos.find(
                        (video) =>
                            video.type === "Trailer" && video.official
                    ) ||
                    youtubeVideos.find(
                        (video) => video.type === "Trailer"
                    ) ||
                    youtubeVideos.find(
                        (video) => video.type === "Teaser"
                    ) ||
                    youtubeVideos[0]

                if (!selectedTrailer) {
                    setError("No trailer available for this title.")
                    return
                }

                setTrailer(selectedTrailer)
            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name !== "AbortError"
                ) {
                    console.error("Trailer error:", error)
                    setError(error.message)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchTrailer()

        return () => controller.abort()
    }, [movieId, mediaType, isOpen])

    useEffect(() => {
        if (!isOpen) return

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose()
        }

        window.addEventListener("keydown", handleEscape)

        return () => {
            window.removeEventListener("keydown", handleEscape)
        }
    }, [isOpen, onClose])

    if (!isOpen) return null

    return (
        <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Watch trailer"
                className="w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div>
                        <h2 className="font-semibold text-white">
                            Watch Trailer
                        </h2>

                        {trailer && (
                            <p className="mt-1 text-xs text-muted">
                                {trailer.name}
                            </p>
                        )}
                    </div>

                    <button
                        onClick={onClose}
                        aria-label="Close trailer"
                        className="rounded-full p-2 text-muted transition hover:bg-white/10 hover:text-white"
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="relative aspect-video bg-black">
                    {loading ? (
                        <div className="flex h-full flex-col items-center justify-center gap-3 text-muted">
                            <LoaderCircle
                                className="animate-spin"
                                size={32}
                            />
                            <p>Loading trailer...</p>
                        </div>
                    ) : error ? (
                        <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                            <Play size={36} className="text-muted" />
                            <p className="text-gray-300">{error}</p>
                        </div>
                    ) : trailer ? (
                        <iframe
                            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`}
                            title={trailer.name}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    ) : null}
                </div>
            </div>
        </div>
    )
}
