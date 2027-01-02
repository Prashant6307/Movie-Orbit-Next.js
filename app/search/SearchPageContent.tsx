
"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Search } from "lucide-react"

import type {
    SearchResult,
    SearchResponse,
} from "@/types/movie"

import SearchResultCard from "@/components/search/SearchResultCard"

export default function SearchPageContent() {
    const searchParams = useSearchParams()
    const router = useRouter()

    const [query, setQuery] = useState("")
    const [searchTerm, setSearchTerm] = useState("")
    const [results, setResults] = useState<SearchResult[]>([])

    const [loading, setLoading] = useState(false)
    const [searched, setSearched] = useState(false)
    const [error, setError] = useState("")

    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    const [mediaFilter, setMediaFilter] = useState<
        "all" | "movie" | "tv"
    >("all")

    // Read query from URL
    useEffect(() => {
        const urlQuery = searchParams.get("query")?.trim()

        if (urlQuery) {
            setQuery(urlQuery)
            setSearchTerm(urlQuery)
            setPage(1)
            setMediaFilter("all")
            setSearched(true)
        }
    }, [searchParams])

    // Filter results based on selected media type
    const filteredResults = results.filter((item) =>
        mediaFilter === "all"
            ? true
            : item.media_type === mediaFilter
    )

    // Handle search form submission
    const handleSearch = (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        const trimmedQuery = query.trim()

        if (!trimmedQuery) return

        setError("")
        setMediaFilter("all")
        setPage(1)
        setSearched(true)
        setSearchTerm(trimmedQuery)

        router.replace(
            `/search?query=${encodeURIComponent(trimmedQuery)}`
        )
    }

    // Fetch search results
    useEffect(() => {
        if (!searched || !searchTerm) return

        const controller = new AbortController()

        const fetchResults = async () => {
            try {
                setLoading(true)
                setError("")

                const response = await fetch(
                    `/api/search?query=${encodeURIComponent(searchTerm)}&page=${page}`,
                    {
                        signal: controller.signal,
                        cache: "no-store",
                    }
                )

                if (!response.ok) {
                    throw new Error("Failed to fetch search results")
                }

                const result: SearchResponse = await response.json()

                if (!result.success) {
                    throw new Error("Search request failed")
                }

                // Remove people from TMDB multi-search results
                const titleResults = result.data.results.filter(
                    (item) =>
                        item.media_type === "movie" ||
                        item.media_type === "tv"
                )

                setResults(titleResults)

                setTotalPages(
                    Math.max(1, Math.min(result.data.total_pages, 500))
                )

            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name !== "AbortError"
                ) {
                    console.error("Search error:", error)
                    setError(error.message)
                    setResults([])
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchResults()

        return () => controller.abort()

    }, [searched, searchTerm, page])

    return (
        <main className="min-h-screen bg-background px-6 pb-20 pt-32 sm:px-12 lg:px-20">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-10">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                        Explore Movie Orbit
                    </p>

                    <h1 className="text-4xl font-bold sm:text-5xl">
                        Search Movies & TV Shows
                    </h1>

                    <p className="mt-3 max-w-xl text-muted">
                        Discover your next favorite movie or series.
                    </p>
                </div>

                {/* Search Form */}
                <form
                    onSubmit={handleSearch}
                    className="flex max-w-3xl gap-3"
                >
                    <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-surface px-4 focus-within:border-primary">
                        <Search
                            size={20}
                            className="shrink-0 text-muted"
                        />

                        <input
                            type="search"
                            value={query}
                            onChange={(event) =>
                                setQuery(event.target.value)
                            }
                            placeholder="Search movies, TV shows..."
                            className="w-full bg-transparent py-4 text-white outline-none placeholder:text-muted"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={!query.trim() || loading}
                        className="rounded-xl bg-primary px-7 font-semibold text-white transition hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Search
                    </button>
                </form>

                {/* Results Section */}
                <section className="mt-14">

                    {/* Media Filters */}
                    {searched && (
                        <div className="mb-8 flex flex-wrap gap-3">
                            {[
                                { label: "All", value: "all" },
                                { label: "Movies", value: "movie" },
                                { label: "TV Shows", value: "tv" },
                            ].map((filter) => (
                                <button
                                    key={filter.value}
                                    type="button"
                                    onClick={() =>
                                        setMediaFilter(
                                            filter.value as typeof mediaFilter
                                        )
                                    }
                                    className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                                        mediaFilter === filter.value
                                            ? "bg-primary text-white"
                                            : "border border-white/10 bg-surface text-muted hover:text-white"
                                    }`}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Loading State */}
                    {loading && (
                        <>
                            <h2 className="mb-6 text-xl font-semibold">
                                Searching...
                            </h2>

                            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                                {Array.from({ length: 12 }).map(
                                    (_, index) => (
                                        <div key={index}>
                                            <div className="aspect-2/3 animate-pulse rounded-xl bg-surface" />

                                            <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-surface" />

                                            <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-surface" />
                                        </div>
                                    )
                                )}
                            </div>
                        </>
                    )}

                    {/* Error State */}
                    {!loading && error && (
                        <div className="flex min-h-[250px] flex-col items-center justify-center text-center">
                            <h2 className="text-xl font-semibold text-white">
                                Something went wrong
                            </h2>

                            <p className="mt-2 text-sm text-red-400">
                                {error}
                            </p>
                        </div>
                    )}

                    {/* Results */}
                    {!loading &&
                        !error &&
                        searched &&
                        filteredResults.length > 0 && (
                            <>
                                <div className="mb-6">
                                    <h2 className="text-2xl font-bold">
                                        Search Results
                                    </h2>

                                    <p className="mt-2 text-sm text-muted">
                                        Found {filteredResults.length} results
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                                    {filteredResults.map((item) => (
                                        <SearchResultCard
                                            key={`${item.media_type}-${item.id}`}
                                            item={item}
                                        />
                                    ))}
                                </div>
                            </>
                        )}

                    {/* Empty State */}
                    {!loading &&
                        !error &&
                        searched &&
                        filteredResults.length === 0 && (
                            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
                                <div className="mb-5 rounded-full bg-surface p-5">
                                    <Search
                                        size={32}
                                        className="text-accent"
                                    />
                                </div>

                                <h2 className="text-xl font-semibold">
                                    No Results Found
                                </h2>

                                <p className="mt-2 text-sm text-muted">
                                    Try another search or change your media filter.
                                </p>
                            </div>
                        )}

                    {/* Initial State */}
                    {!searched && (
                        <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
                            <div className="mb-5 rounded-full bg-surface p-5">
                                <Search
                                    size={32}
                                    className="text-accent"
                                />
                            </div>

                            <h2 className="text-xl font-semibold">
                                Find Something to Watch
                            </h2>

                            <p className="mt-2 max-w-md text-sm text-muted">
                                Search for your favorite movies and TV shows
                                to explore their details, trailers, and more.
                            </p>
                        </div>
                    )}

                </section>

                {/* Pagination */}
                {!loading &&
                    !error &&
                    searched &&
                    results.length > 0 && (
                        <div className="mt-12 flex items-center justify-center gap-5">
                            <button
                                type="button"
                                onClick={() => setPage((prev) => prev - 1)}
                                disabled={page <= 1}
                                className="rounded-lg border border-white/10 px-5 py-2 text-sm transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Previous
                            </button>

                            <span className="text-sm text-muted">
                                Page {page} of {totalPages}
                            </span>

                            <button
                                type="button"
                                onClick={() => setPage((prev) => prev + 1)}
                                disabled={page >= totalPages}
                                className="rounded-lg border border-white/10 px-5 py-2 text-sm transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                            </button>
                        </div>
                    )}

            </div>
        </main>
    )
}
