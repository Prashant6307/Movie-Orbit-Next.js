
"use client"

import { useEffect, useState } from "react"
import type { Genre, GenreResponse } from "@/types/genre"

interface GenreFilterProps {
    selectedGenre: number | null
    onGenreChange: (genreId: number | null) => void
    endpoint?: string
}

const GenreFilter = ({
    selectedGenre,
    onGenreChange,
    endpoint = "/api/genres/movies",
}: GenreFilterProps) => {
    const [genres, setGenres] = useState<Genre[]>([])

    useEffect(() => {
        const controller = new AbortController()

        const fetchGenres = async () => {
            try {
                const response = await fetch(endpoint, {
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error("Failed to fetch genres")
                }

                const result: GenreResponse = await response.json()

                if (result.success) {
                    setGenres(result.data.genres)
                }
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    console.error("Error fetching genres:", error)
                }
            }
        }

        fetchGenres()

        return () => controller.abort()
    }, [endpoint])

    return (
        <div className="flex flex-wrap gap-3">
            <button
                onClick={() => onGenreChange(null)}
                className={`rounded-full border px-5 py-2 text-sm transition ${
                    selectedGenre === null
                        ? "border-primary bg-primary text-white"
                        : "border-white/10 bg-surface text-gray-300 hover:border-primary"
                }`}
            >
                All
            </button>

            {genres.map((genre) => (
                <button
                    key={genre.id}
                    onClick={() => onGenreChange(genre.id)}
                    className={`rounded-full border px-5 py-2 text-sm transition ${
                        selectedGenre === genre.id
                            ? "border-primary bg-primary text-white"
                            : "border-white/10 bg-surface text-gray-300 hover:border-primary"
                    }`}
                >
                    {genre.name}
                </button>
            ))}
        </div>
    )
}

export default GenreFilter
