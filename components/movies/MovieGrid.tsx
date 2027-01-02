
import MovieCard from "@/components/movies/MovieCard"
import type { Movie } from "@/types/movie"

interface MovieGridProps {
    movies: Movie[]
}

const MovieGrid = ({ movies }: MovieGridProps) => {
    if (movies.length === 0) {
        return (
            <p className="py-16 text-center text-muted">
                No movies found.
            </p>
        )
    }

    return (
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    )
}

export default MovieGrid
