
import HeroSection from "@/components/home/HeroSection"
import TrendingMovies from "@/components/home/TrendingMovies"
import MovieSection from "@/components/home/MovieSection"
import TVCarousel from "@/components/tv/TVCarousel"
import GenreExplorer from "@/components/home/GenreExplorer"
import FeaturedCollections from "@/components/home/FeaturedCollections"
import CallToAction from "@/components/home/CallToAction"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TrendingMovies />

      <MovieSection
        title="Popular Movies"
        subtitle="Discover what's popular"
        endpoint="/api/movies/popular"
      />

      <MovieSection
        title="Top Rated"
        subtitle="Critically acclaimed"
        endpoint="/api/movies/top-rated"
      />

      <MovieSection
        title="Now Playing"
        subtitle="Currently in theatres"
        endpoint="/api/movies/now-playing"
      />

      <MovieSection
        title="Upcoming Movies"
        subtitle="Coming soon"
        endpoint="/api/movies/upcoming"
      />

      <TVCarousel
        title="Popular TV Shows"
        subtitle="Binge-worthy series"
        endpoint="/api/tv/popular"
      />

      <GenreExplorer />
      <FeaturedCollections />
      <CallToAction />
    </main>
  )
}
