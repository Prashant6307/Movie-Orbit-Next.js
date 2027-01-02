
"use client"

import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"
import { motion } from "motion/react"

import type { Movie } from "@/types/movie"

interface MovieCardProps {
    movie: Movie
}

const MovieCard = ({ movie }: MovieCardProps) => {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.25 }}
            className="group min-w-0"
        >
            <Link href={`/movies/${movie.id}`} className="block">
                <div className="relative aspect-2/3 overflow-hidden rounded-xl bg-surface">
                    {movie.poster_path ? (
                        <Image
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie.title}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
                            className="object-cover transition duration-500 group-hover:scale-110"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center p-4 text-center text-sm text-muted">
                            No poster available
                        </div>
                    )}

                    <div className="absolute left-2 top-2 flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-xs font-semibold text-yellow-400 backdrop-blur">
                        <Star size={12} fill="currentColor" />
                        {movie.vote_average.toFixed(1)}
                    </div>
                </div>

                <div className="mt-3">
                    <h3 className="truncate font-semibold text-foreground transition group-hover:text-accent">
                        {movie.title}
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                        {movie.release_date
                            ? movie.release_date.slice(0, 4)
                            : "Release year unavailable"}
                    </p>
                </div>
            </Link>
        </motion.div>
    )
}

export default MovieCard
