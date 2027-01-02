
export interface Genre {
    id: number
    name: string
}

export interface GenreResponse {
    success: boolean
    data: {
        genres: Genre[]
    }
}
