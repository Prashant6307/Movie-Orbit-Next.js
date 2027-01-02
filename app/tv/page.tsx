
import { Suspense } from "react"
import TVPageContent from "./TVPageContent"

export default function TVPage() {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-background px-6 pb-20 pt-32 sm:px-12 lg:px-20">
                    <div className="mb-10">
                        <div className="mb-4 h-4 w-40 animate-pulse rounded bg-surface" />
                        <div className="h-12 w-72 animate-pulse rounded bg-surface" />
                    </div>

                    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {Array.from({ length: 12 }).map((_, index) => (
                            <div
                                key={index}
                                className="aspect-2/3 animate-pulse rounded-xl bg-surface"
                            />
                        ))}
                    </div>
                </main>
            }
        >
            <TVPageContent />
        </Suspense>
    )
}
