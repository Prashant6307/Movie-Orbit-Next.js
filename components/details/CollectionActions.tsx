
"use client"

import { useEffect, useState } from "react"
import { Heart, Bookmark, Check, Loader2 } from "lucide-react"
import { useAuth, SignInButton } from "@clerk/nextjs"

interface CollectionActionsProps {
    tmdbId: number
    mediaType: "movie" | "tv"
}

interface SavedItem {
    id: number
    tmdbId: number
    mediaType: string
}

export default function CollectionActions({
    tmdbId,
    mediaType,
}: CollectionActionsProps) {
    const { isLoaded, isSignedIn } = useAuth()

    const [watchlistId, setWatchlistId] = useState<number | null>(null)
    const [favoriteId, setFavoriteId] = useState<number | null>(null)

    const [loading, setLoading] = useState<
        "watchlist" | "favorites" | null
    >(null)

    const [message, setMessage] = useState("")

    useEffect(() => {
        if (!isLoaded || !isSignedIn) return

        const checkCollections = async () => {
            try {
                const [watchlistRes, favoritesRes] = await Promise.all([
                    fetch("/api/watchlist"),
                    fetch("/api/favorites"),
                ])

                if (!watchlistRes.ok || !favoritesRes.ok) {
                    throw new Error("Unable to fetch collections")
                }

                const [watchlistData, favoritesData] = await Promise.all([
                    watchlistRes.json(),
                    favoritesRes.json(),
                ])

                const watchlistItem = watchlistData.watchlist?.find(
                    (item: SavedItem) =>
                        item.tmdbId === tmdbId &&
                        item.mediaType === mediaType
                )

                const favoriteItem = favoritesData.favorites?.find(
                    (item: SavedItem) =>
                        item.tmdbId === tmdbId &&
                        item.mediaType === mediaType
                )

                setWatchlistId(watchlistItem?.id ?? null)
                setFavoriteId(favoriteItem?.id ?? null)

            } catch (error) {
                console.error("Collection check failed:", error)
            }
        }

        checkCollections()
    }, [isLoaded, isSignedIn, tmdbId, mediaType])

    const handleToggle = async (
        collectionType: "watchlist" | "favorites"
    ) => {
        const recordId =
            collectionType === "watchlist"
                ? watchlistId
                : favoriteId

        try {
            setLoading(collectionType)
            setMessage("")

            const response = recordId !== null
                ? await fetch(`/api/${collectionType}/${recordId}`, {
                    method: "DELETE",
                })
                : await fetch(`/api/${collectionType}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ tmdbId, mediaType }),
                })

            const result = await response.json()

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Action failed")
            }

            if (collectionType === "watchlist") {
                setWatchlistId(recordId !== null ? null : result.id ?? null)
            } else {
                setFavoriteId(recordId !== null ? null : result.id ?? null)
            }

            setMessage(
                recordId !== null
                    ? `Removed from ${collectionType === "watchlist" ? "watchlist" : "favorites"}.`
                    : `Added to ${collectionType === "watchlist" ? "watchlist" : "favorites"}.`
            )

            // Refresh the collection to obtain the new database record ID.
            if (recordId === null) {
                const refresh = await fetch(`/api/${collectionType}`)
                const data = await refresh.json()

                const collection = collectionType === "watchlist"
                    ? data.watchlist
                    : data.favorites

                const savedItem = collection?.find(
                    (item: SavedItem) =>
                        item.tmdbId === tmdbId &&
                        item.mediaType === mediaType
                )

                if (collectionType === "watchlist") {
                    setWatchlistId(savedItem?.id ?? null)
                } else {
                    setFavoriteId(savedItem?.id ?? null)
                }
            }

        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            )
        } finally {
            setLoading(null)
        }
    }

    if (!isLoaded) return null

    if (!isSignedIn) {
        return (
            <SignInButton mode="modal">
                <button className="rounded-xl bg-primary px-5 py-3 font-medium text-white">
                    Sign in to save
                </button>
            </SignInButton>
        )
    }

    return (
        <div className="flex flex-wrap items-center gap-3">
            <button
                onClick={() => handleToggle("watchlist")}
                disabled={loading !== null}
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-medium transition hover:bg-white/10 disabled:opacity-60"
            >
                {loading === "watchlist" ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                ) : watchlistId !== null ? (
                    <Check className="h-5 w-5 text-green-400" />
                ) : (
                    <Bookmark className="h-5 w-5" />
                )}

                {watchlistId !== null
                    ? "Remove from Watchlist"
                    : "Add to Watchlist"}
            </button>

            <button
                onClick={() => handleToggle("favorites")}
                disabled={loading !== null}
                className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-white transition hover:bg-primary/80 disabled:opacity-60"
            >
                {loading === "favorites" ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                ) : favoriteId !== null ? (
                    <Check className="h-5 w-5" />
                ) : (
                    <Heart className="h-5 w-5" />
                )}

                {favoriteId !== null
                    ? "Remove from Favorites"
                    : "Add to Favorites"}
            </button>

            {message && (
                <p className="w-full text-sm text-muted" role="status">
                    {message}
                </p>
            )}
        </div>
    )
}
