
import CollectionCard, {
    type CollectionItem,
} from "./CollectionCard"

interface CollectionGridProps {
    items: CollectionItem[]
    onRemove: (
        id: number,
        collectionType: "watchlist" | "favorites"
    ) => void
    removingId: number | null
}

export default function CollectionGrid({
    items,
    onRemove,
    removingId,
}: CollectionGridProps) {
    return (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {items.map((item) => (
                <CollectionCard
                    key={`${item.collectionType}-${item.id}`}
                    item={item}
                    onRemove={onRemove}
                    removing={removingId === item.id}
                />
            ))}
        </div>
    )
}
