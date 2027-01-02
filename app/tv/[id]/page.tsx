
import { Suspense } from "react"
import TVDetailsContent from "./TVDetailsContent"

export default function TVDetailsPage() {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-background px-6 pb-20 pt-32 sm:px-12 lg:px-20">
                    <div className="h-112.5 animate-pulse rounded-2xl bg-surface" />
                    <div className="mt-8 h-8 w-1/2 animate-pulse rounded bg-surface" />
                    <div className="mt-4 h-4 w-full animate-pulse rounded bg-surface" />
                </main>
            }
        >
            <TVDetailsContent />
        </Suspense>
    )
}
