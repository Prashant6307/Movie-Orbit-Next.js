
import Link from "next/link"
import { Orbit } from "lucide-react"

const Footer = () => {
    return (
        <footer className="mt-auto border-t border-white/10 bg-[#0D0D15]">
            <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">

                <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

                    {/* Brand */}
                    <div>
                        <Link href="/" className="mb-4 flex items-center gap-2">
                            <Orbit className="h-7 w-7 text-purple-500" />
                            <span className="text-xl font-bold text-white">
                                Movie <span className="text-purple-400">Orbit</span>
                            </span>
                        </Link>

                        <p className="max-w-xs text-sm leading-6 text-zinc-400">
                            Explore the universe of movies and TV shows.
                            Discover your next favorite story with Movie Orbit.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold text-white">
                            Explore
                        </h3>

                        <div className="flex flex-col gap-3">
                            <Link href="/movies" className="text-sm text-zinc-400 hover:text-purple-400">
                                Movies
                            </Link>
                            <Link href="/tv" className="text-sm text-zinc-400 hover:text-purple-400">
                                TV Shows
                            </Link>
                            <Link href="/search" className="text-sm text-zinc-400 hover:text-purple-400">
                                Search
                            </Link>
                            <Link href="/my-list" className="text-sm text-zinc-400 hover:text-purple-400">
                                My List
                            </Link>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex flex-col items-center gap-5">
                        <a href="https://github.com" target="_blank" rel="noreferrer"
                            className="text-sm text-zinc-400 hover:text-purple-400">
                            GitHub
                        </a>

                        <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                            className="text-sm text-zinc-400 hover:text-purple-400">
                            LinkedIn
                        </a>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-10 border-t border-white/10 pt-6 text-center">
                    <p className="text-xs text-zinc-500">
                        ©  2027 Movie Orbit. All rights reserved.
                    </p>
                    <p className="mt-2 text-xs text-zinc-600">
                        Movie data provided by TMDB.
                    </p>
                </div>

            </div>
        </footer>
    )
}

export default Footer
