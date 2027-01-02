export interface Movie {
    id: number,
    title: string,
    overview: string,
    backdrop_path: string | null,
    poster_path: string | null,
    vote_average: number,
    release_date: string,
}

export interface TrendingMoviesResponse {
    success: boolean
    data: {
        page: number
        results: Movie[]
        total_pages: number
        total_results: number
    }
}

export interface SearchResult {
    id: number
    media_type: "movie" | "tv" | "person"
    title?: string
    name?: string
    overview: string
    poster_path: string | null
    backdrop_path: string | null
    vote_average: number
    release_date?: string
    first_air_date?: string
}

export interface SearchResponse {
    success: boolean
    data: {
        page: number
        results: SearchResult[]
        total_pages: number
        total_results: number
    }
}