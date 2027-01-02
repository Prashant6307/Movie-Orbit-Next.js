import { Search } from "lucide-react"

interface EmptyStateProps {
    title: string
    description: string
}

export default function EmptyState({
    title,
    description,
}: EmptyStateProps) {
    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
            <div className="mb-5 rounded-full bg-surface p-5">
                <Search size={32} className="text-accent" />
            </div>

            <h2 className="text-xl font-semibold text-white">
                {title}
            </h2>

            <p className="mt-2 max-w-md text-sm text-muted">
                {description}
            </p>
        </div>
    )
}