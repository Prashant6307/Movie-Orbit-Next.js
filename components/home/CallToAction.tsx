
import Link from "next/link"
import { ArrowRight, Orbit } from "lucide-react"

const CallToAction = () => {
    return (
        <section className="px-6 py-20 sm:px-12 lg:px-20">
            <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-linear-to-br from-[#25134A] via-[#171720] to-[#09090F] px-8 py-16 text-center sm:px-16">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

                <div className="relative z-10 mx-auto max-w-2xl">
                    <Orbit
                        size={42}
                        className="mx-auto mb-6 text-accent"
                    />

                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                        Your next favorite is waiting
                    </p>

                    <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
                        Your Movie Journey Starts Here.
                    </h2>

                    <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-300 sm:text-base">
                        Discover incredible movies, explore unforgettable
                        stories, and create a watchlist of everything
                        you want to watch.
                    </p>

                    <Link
                        href="/movies"
                        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3 font-semibold text-white transition hover:bg-purple-600"
                    >
                        Explore Movies
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default CallToAction
