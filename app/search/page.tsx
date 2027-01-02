
import { Suspense } from "react"
import SearchPageContent from "./SearchPageContent"


export default function SearchPage() {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-background px-6 pb-20 pt-32 sm:px-12 lg:px-20">
                    <div className="mx-auto max-w-7xl animate-pulse">
                        <div className="mb-8 h-10 w-80 rounded-lg bg-surface" />
                        <div className="h-14 max-w-3xl rounded-xl bg-surface" />

                        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {Array.from({ length: 10 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="aspect-2/3 rounded-xl bg-surface"
                                />
                            ))}
                        </div>
                    </div>
                </main>
            }
        >
            <SearchPageContent />
        </Suspense>
    )
}
