
import Image from "next/image"
import Link from "next/link"
import { Star, Film } from "lucide-react"
import type { SearchResult } from "@/types/movie"

interface SearchResultCardProps {
    item: SearchResult
}

export default function SearchResultCard({ item }: SearchResultCardProps) {
    const isMovie = item.media_type === "movie"

    const title = item.title || item.name || "Untitled"

    const date = isMovie
        ? item.release_date
        : item.first_air_date

    const year = date ? date.slice(0, 4) : "Unknown"

    const href = isMovie
        ? `/movies/${item.id}`
        : `/tv/${item.id}`

    return (
        <Link href={href} className="group block">
            <div className="relative aspect-2/3 overflow-hidden rounded-xl bg-surface">
                {item.poster_path ? (
                    <Image
                        src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                        alt={title}
                        fill
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 200px"
                        className="object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 text-muted">
                        <Film size={36} />
                        <span className="text-xs">No poster available</span>
                    </div>
                )}

                <div className="absolute left-2 top-2 rounded-md bg-black/80 px-2 py-1 text-xs font-medium text-accent backdrop-blur">
                    {isMovie ? "MOVIE" : "TV SHOW"}
                </div>
            </div>

            <div className="mt-3">
                <h3 className="truncate font-semibold text-white transition group-hover:text-accent">
                    {title}
                </h3>

                <div className="mt-1 flex items-center justify-between text-xs text-muted">
                    <span>{year}</span>

                    <span className="flex items-center gap-1">
                        <Star size={13} className="fill-yellow-400 text-yellow-400" />
                        {item.vote_average?.toFixed(1) ?? "N/A"}
                    </span>
                </div>
            </div>
        </Link>
    )
}
