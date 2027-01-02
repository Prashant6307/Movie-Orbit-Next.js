
"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, Trash2, Film, Tv } from "lucide-react"

export interface CollectionItem {
    id: number
    tmdbId: number
    mediaType: "movie" | "tv"
    collectionType: "watchlist" | "favorites"
    title: string
    poster_path: string | null
    vote_average: number
    release_date?: string
    first_air_date?: string
}

interface CollectionCardProps {
    item: CollectionItem
    onRemove: (
        id: number,
        collectionType: "watchlist" | "favorites"
    ) => void
    removing?: boolean
}

export default function CollectionCard({
    item,
    onRemove,
    removing = false,
}: CollectionCardProps) {
    const title = item.title
    const date = item.mediaType === "movie"
        ? item.release_date
        : item.first_air_date

    const year = date
        ? new Date(date).getFullYear()
        : "N/A"

    const detailsHref = item.mediaType === "movie"
        ? `/movies/${item.tmdbId}`
        : `/tv/${item.tmdbId}`

    const poster = item.poster_path
        ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
        : null

    return (
        <div className="group overflow-hidden rounded-xl border border-white/10 bg-surface transition hover:-translate-y-1 hover:border-purple-500/40">

            {/* Poster */}
            <div className="relative aspect-2/3 overflow-hidden bg-[#20202C]">
                <Link href={detailsHref}>
                    {poster ? (
                        <Image
                            src={poster}
                            alt={title}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                            className="object-cover transition duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center">
                            {item.mediaType === "movie" ? (
                                <Film size={40} className="text-muted" />
                            ) : (
                                <Tv size={40} className="text-muted" />
                            )}
                        </div>
                    )}
                </Link>

                {/* Rating */}
                <div className="absolute left-3 top-3 flex items-center gap-1 rounded-md bg-black/80 px-2 py-1 text-xs font-semibold text-white">
                    <Star size={12} className="fill-yellow-400 text-yellow-400" />
                    {item.vote_average.toFixed(1)}
                </div>

                {/* Remove */}
                <button
                    type="button"
                    onClick={() => onRemove(item.id, item.collectionType)}
                    disabled={removing}
                    aria-label={`Remove ${title}`}
                    className="absolute right-3 top-3 rounded-lg bg-black/80 p-2 text-white opacity-100 transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50 sm:opacity-0 sm:group-hover:opacity-100"
                >
                    <Trash2 size={16} />
                </button>
            </div>

            {/* Information */}
            <div className="p-3">
                <Link href={detailsHref}>
                    <h3 className="truncate font-semibold text-white transition hover:text-accent">
                        {title}
                    </h3>
                </Link>

                <div className="mt-2 flex items-center justify-between text-xs text-muted">
                    <span>
                        {item.mediaType === "movie" ? "Movie" : "TV Show"}
                    </span>

                    <span>{year}</span>
                </div>
            </div>
        </div>
    )
}
