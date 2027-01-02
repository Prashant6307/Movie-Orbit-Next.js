
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const collections = [
    {
        title: "Sci-Fi Universe",
        description: "Explore worlds beyond imagination.",
        genre: 878,
        number: "01",
        accent: "from-violet-600/40",
    },
    {
        title: "Action & Adventure",
        description: "For stories that keep you on edge.",
        genre: 28,
        number: "02",
        accent: "from-orange-600/40",
    },
    {
        title: "Heartfelt Stories",
        description: "Stories that stay with you.",
        genre: 18,
        number: "03",
        accent: "from-pink-600/40",
    },
    {
        title: "Comedy Nights",
        description: "Find your next laugh.",
        genre: 35,
        number: "04",
        accent: "from-amber-600/40",
    },
]

const FeaturedCollections = () => {
    return (
        <section className="px-6 py-16 sm:px-12 lg:px-20">
            <div className="mb-10">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                    Curated for you
                </p>
                <h2 className="text-3xl font-bold sm:text-4xl">
                    Explore Collections
                </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                {collections.map((collection) => (
                    <Link
                        key={collection.number}
                        href={`/movies?genre=${collection.genre}`}
                        className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-linear-to-br ${collection.accent} to-surface p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/50`}
                    >
                        <div className="flex items-start justify-between">
                            <span className="text-sm text-white/40">
                                COLLECTION / {collection.number}
                            </span>
                            <ArrowUpRight
                                className="text-white/50 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                                size={22}
                            />
                        </div>

                        <div className="mt-12">
                            <h3 className="text-2xl font-bold sm:text-3xl">
                                {collection.title}
                            </h3>
                            <p className="mt-2 text-sm text-gray-300">
                                {collection.description}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default FeaturedCollections
