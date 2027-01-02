
"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@clerk/nextjs"

import CollectionTabs from "./CollectionTabs"
import CollectionGrid from "./CollectionGrid"

import type { CollectionItem } from "./CollectionCard"

import EmptyState from "@/components/shared/EmptyState"
import LoadingSkeleton from "@/components/shared/LoadingSkeleton"
import SectionHeading from "@/components/shared/SectionHeading"

type CollectionType = "watchlist" | "favorites"

interface DatabaseCollectionItem {
    id: number
    tmdbId: number
    mediaType: "movie" | "tv"
    userId: number
    createdAt: string
}

interface CollectionResponse {
    success: boolean
    watchlist?: DatabaseCollectionItem[]
    favorites?: DatabaseCollectionItem[]
    message?: string
}

interface TMDBDetails {
    title?: string
    name?: string
    poster_path: string | null
    vote_average: number
    release_date?: string
    first_air_date?: string
}

export default function MyListContent() {
    const { isLoaded, isSignedIn } = useAuth()

    const [items, setItems] = useState<CollectionItem[]>([])
    const [activeTab, setActiveTab] = useState<
        "all" | "watchlist" | "favorites"
    >("all")

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [removingId, setRemovingId] = useState<number | null>(null)

    // Fetch TMDB details for a saved item
    const enrichItem = async (
        item: DatabaseCollectionItem,
        collectionType: CollectionType
    ): Promise<CollectionItem> => {
        const endpoint = item.mediaType === "movie"
            ? `/api/movies/${item.tmdbId}`
            : `/api/tv/${item.tmdbId}`

        const response = await fetch(endpoint)

        if (!response.ok) {
            throw new Error("Unable to fetch title details")
        }

        const result = await response.json()

        if (!result.success) {
            throw new Error("Unable to fetch title details")
        }

        const details: TMDBDetails = result.data

        return {
            id: item.id,
            tmdbId: item.tmdbId,
            mediaType: item.mediaType,
            collectionType,
            title: details.title || details.name || "Untitled",
            poster_path: details.poster_path,
            vote_average: details.vote_average || 0,
            release_date: details.release_date,
            first_air_date: details.first_air_date,
        }
    }

    // Fetch both collections
    const fetchCollections = async () => {
        try {
            setLoading(true)
            setError("")

            const [watchlistResponse, favoritesResponse] =
                await Promise.all([
                    fetch("/api/watchlist", { cache: "no-store" }),
                    fetch("/api/favorites", { cache: "no-store" }),
                ])

            if (!watchlistResponse.ok || !favoritesResponse.ok) {
                throw new Error("Unable to fetch your collections")
            }

            const watchlistData: CollectionResponse =
                await watchlistResponse.json()

            const favoritesData: CollectionResponse =
                await favoritesResponse.json()

            if (
                !watchlistData.success ||
                !favoritesData.success
            ) {
                throw new Error("Unable to fetch your collections")
            }

            const watchlist = watchlistData.watchlist || []
            const favorites = favoritesData.favorites || []

            const enrichedItems = await Promise.all([
                ...watchlist.map((item) =>
                    enrichItem(item, "watchlist")
                ),
                ...favorites.map((item) =>
                    enrichItem(item, "favorites")
                ),
            ])

            setItems(enrichedItems)

        } catch (error) {
            console.error("Collection error:", error)

            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            )
        } finally {
            setLoading(false)
        }
    }

    // Load collections after authentication is ready
    useEffect(() => {
        if (!isLoaded) return

        if (!isSignedIn) {
            setItems([])
            setLoading(false)
            return
        }

        fetchCollections()
    }, [isLoaded, isSignedIn])

    // Remove an item
    const handleRemove = async (
        id: number,
        collectionType: CollectionType
    ) => {
        try {
            setRemovingId(id)

            const response = await fetch(
                `/api/${collectionType}/${id}`,
                {
                    method: "DELETE",
                }
            )

            const result = await response.json()

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Unable to remove item"
                )
            }

            setItems((prev) =>
                prev.filter(
                    (item) =>
                        !(
                            item.id === id &&
                            item.collectionType === collectionType
                        )
                )
            )

        } catch (error) {
            console.error("Remove error:", error)

            setError(
                error instanceof Error
                    ? error.message
                    : "Unable to remove item"
            )
        } finally {
            setRemovingId(null)
        }
    }

    // Filter items based on active tab
    const filteredItems = items.filter((item) => {
        if (activeTab === "all") return true

        return item.collectionType === activeTab
    })

    // Authentication loading
    if (!isLoaded || loading) {
        return (
            <main className="min-h-screen bg-background px-6 pb-20 pt-32 sm:px-12 lg:px-20">
                <div className="mx-auto max-w-7xl">
                    <SectionHeading
                        title="My List"
                        subtitle="Your personal movie and TV collection."
                    />

                    <LoadingSkeleton count={12} />
                </div>
            </main>
        )
    }

    // Signed-out state
    if (!isSignedIn) {
        return (
            <main className="min-h-screen bg-background px-6 pb-20 pt-32 sm:px-12 lg:px-20">
                <div className="mx-auto max-w-7xl">
                    <EmptyState
                        title="Sign In to View Your List"
                        description="Sign in to access your watchlist and favorite movies and TV shows."
                    />
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-background px-6 pb-20 pt-32 sm:px-12 lg:px-20">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <SectionHeading
                    title="My List"
                    subtitle="Your personal collection of movies and TV shows."
                />

                {/* Tabs */}
                <CollectionTabs
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                />

                {/* Error */}
                {error && (
                    <p className="mb-6 text-sm text-red-400">
                        {error}
                    </p>
                )}

                {/* Collection Count */}
                <p className="mb-6 text-sm text-muted">
                    {filteredItems.length}{" "}
                    {filteredItems.length === 1 ? "title" : "titles"}
                </p>

                {/* Collection */}
                {filteredItems.length > 0 ? (
                    <CollectionGrid
                        items={filteredItems}
                        onRemove={handleRemove}
                        removingId={removingId}
                    />
                ) : (
                    <EmptyState
                        title={
                            activeTab === "watchlist"
                                ? "Your Watchlist Is Empty"
                                : activeTab === "favorites"
                                    ? "No Favorites Yet"
                                    : "Your Collection Is Empty"
                        }
                        description={
                            activeTab === "watchlist"
                                ? "Add movies and TV shows you want to watch later."
                                : activeTab === "favorites"
                                    ? "Save your favorite movies and TV shows here."
                                    : "Start exploring Movie Orbit and build your personal collection."
                        }
                    />
                )}

            </div>
        </main>
    )
}
