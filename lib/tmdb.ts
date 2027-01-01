export async function fetchFromTMDB(url: string) {
    try {
        if (!process.env.TMDB_API_READ_ACCESS_TOKEN) {
            throw new Error("TMDB API token is missing")
        }
        const headers = {
            Authorization: `Bearer ${process.env.TMDB_API_READ_ACCESS_TOKEN}`,
            accept: "application/json"
        }


        const response = await fetch(url, {
            headers
        })

        if (!response.ok) {
            throw new Error("TMDB API request failed")
        }

        const data = await response.json()

        return data
    } catch (error) {
        console.error("TMDB API error:", error)
        throw error
    }
}