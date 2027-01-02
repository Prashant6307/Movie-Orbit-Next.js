interface LoadingSkeletonProps {
    count?: number
    className?: string
}

export default function LoadingSkeleton({
    count = 10,
    className = "",
}: LoadingSkeletonProps) {
    return (
        <div className={`grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 ${className}`}>
            {Array.from({ length: count }).map((_, index) => (
                <div key={index}>
                    <div className="aspect-2/3 animate-pulse rounded-xl bg-surface" />

                    <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-surface" />

                    <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-surface" />
                </div>
            ))}
        </div>
    )
}