
"use client"

interface CollectionTabsProps {
    activeTab: "all" | "watchlist" | "favorites"
    onTabChange: (tab: "all" | "watchlist" | "favorites") => void
}

const tabs = [
    { label: "All", value: "all" },
    { label: "Watchlist", value: "watchlist" },
    { label: "Favorites", value: "favorites" },
] as const

export default function CollectionTabs({
    activeTab,
    onTabChange,
}: CollectionTabsProps) {
    return (
        <div className="mb-8 flex flex-wrap gap-3">
            {tabs.map((tab) => (
                <button
                    key={tab.value}
                    onClick={() => onTabChange(tab.value)}
                    className={`rounded-full px-6 py-2.5 text-sm font-medium transition ${
                        activeTab === tab.value
                            ? "bg-primary text-white"
                            : "border border-white/10 bg-surface text-muted hover:text-white"
                    }`}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    )
}
