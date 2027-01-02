
"use client"

import { useCallback, useEffect, useState } from "react"
import { useUser, SignInButton } from "@clerk/nextjs"
import Image from "next/image"
import { MessageCircle, Send, Trash2, User } from "lucide-react"

interface Comment {
    id: number
    content: string
    createdAt: string
    user: {
        clerkId: string
        username: string
        imageUrl: string | null
    }
}

interface CommentsResponse {
    success: boolean
    totalComments: number
    comments: Comment[]
}

interface CommentsSectionProps {
    movieId: number,
    mediaType: "movie" | "tv"
}

export default function CommentsSection({
    movieId,
    mediaType,
}: CommentsSectionProps) {
    const { isSignedIn, user } = useUser()

    const [comments, setComments] = useState<Comment[]>([])
    const [content, setContent] = useState("")
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState("")

    const fetchComments = useCallback(async () => {
        try {
            setLoading(true)

            const response = await fetch(
                `/api/movies/${movieId}/comments?mediaType=${mediaType}`
            )

            if (!response.ok) {
                const errorData = await response.json()
                console.error("Comments API error:", response.status, errorData)
                throw new Error(errorData.message || "Failed to load comments")
            }

            const result: CommentsResponse = await response.json()

            if (result.success) {
                setComments(result.comments)
            }
        } catch (error) {
            console.error("Comments error:", error)
            setError("Unable to load comments.")
        } finally {
            setLoading(false)
        }
    }, [movieId])

    useEffect(() => {
        fetchComments()
    }, [fetchComments])

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!content.trim()) return

        try {
            setSubmitting(true)
            setError("")

            const response = await fetch(
                `/api/movies/${movieId}/comments?mediaType=${mediaType}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        content,
                        mediaType: "movie",
                    }),
                }
            )

            const result = await response.json()

            if (!response.ok) {
                throw new Error(result.message || "Failed to post comment")
            }

            setContent("")
            await fetchComments()
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            )
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (commentId: number) => {
        try {
            setError("")

            const response = await fetch(
                `/api/movies/${movieId}/comments/${commentId}`,
                {
                    method: "DELETE",
                }
            )

            const result = await response.json()

            if (!response.ok) {
                throw new Error(result.message || "Failed to delete comment")
            }

            setComments((previous) =>
                previous.filter((comment) => comment.id !== commentId)
            )
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            )
        }
    }

    return (
        <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 lg:px-20">

            <div className="mb-8 flex items-center gap-3">
                <MessageCircle className="text-accent" size={24} />

                <div>
                    <h2 className="text-2xl font-bold">Community Discussion</h2>
                    <p className="mt-1 text-sm text-muted">
                        Share your thoughts about this movie
                    </p>
                </div>
            </div>

            {/* Comment Form */}
            {isSignedIn ? (
                <form onSubmit={handleSubmit} className="mb-10">
                    <div className="rounded-xl border border-border bg-surface p-4">
                        <div className="mb-3 flex items-center gap-3">
                            {user?.imageUrl ? (
                                <Image
                                    src={user.imageUrl}
                                    alt="Your profile"
                                    width={36}
                                    height={36}
                                    className="rounded-full"
                                />
                            ) : (
                                <User className="text-muted" />
                            )}

                            <span className="text-sm font-semibold">
                                {user?.fullName || user?.username || "You"}
                            </span>
                        </div>

                        <textarea
                            value={content}
                            onChange={(event) => setContent(event.target.value)}
                            placeholder="What did you think about this movie?"
                            maxLength={1000}
                            rows={3}
                            className="w-full resize-none bg-transparent text-sm text-white outline-none placeholder:text-muted"
                        />

                        <div className="mt-3 flex items-center justify-between">
                            <span className="text-xs text-muted">
                                {content.length}/1000
                            </span>

                            <button
                                type="submit"
                                disabled={!content.trim() || submitting}
                                className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Send size={15} />
                                {submitting ? "Posting..." : "Post Comment"}
                            </button>
                        </div>
                    </div>
                </form>
            ) : (
                <div className="mb-10 rounded-xl border border-border bg-surface p-5 text-center">
                    <p className="mb-3 text-sm text-muted">
                        Sign in to join the discussion.
                    </p>

                    <SignInButton mode="modal">
                        <button className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white">
                            Sign In
                        </button>
                    </SignInButton>
                </div>
            )}

            {error && (
                <p className="mb-5 text-sm text-red-400">{error}</p>
            )}

            {/* Comments List */}
            <div className="space-y-5">
                {loading ? (
                    <p className="text-sm text-muted">Loading comments...</p>
                ) : comments.length === 0 ? (
                    <div className="rounded-xl border border-border bg-surface p-8 text-center">
                        <MessageCircle
                            size={30}
                            className="mx-auto mb-3 text-muted"
                        />
                        <p className="font-semibold">No comments yet</p>
                        <p className="mt-1 text-sm text-muted">
                            Be the first to share your thoughts!
                        </p>
                    </div>
                ) : (
                    comments.map((comment) => (
                        <article
                            key={comment.id}
                            className="rounded-xl border border-border bg-surface p-5"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex min-w-0 items-center gap-3">
                                    {comment.user.imageUrl ? (
                                        <Image
                                            src={comment.user.imageUrl}
                                            alt={comment.user.username}
                                            width={40}
                                            height={40}
                                            className="rounded-full"
                                        />
                                    ) : (
                                        <div className="flex size-10 items-center justify-center rounded-full bg-surface-hover">
                                            <User size={18} />
                                        </div>
                                    )}

                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold">
                                            {comment.user.username}
                                        </p>
                                        <p className="text-xs text-muted">
                                            {new Date(comment.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                {user?.id === comment.user.clerkId && (
                                    <button
                                        onClick={() => handleDelete(comment.id)}
                                        aria-label="Delete comment"
                                        className="rounded-lg p-2 text-muted transition hover:bg-red-500/10 hover:text-red-400"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                )}
                            </div>

                            <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-gray-300">
                                {comment.content}
                            </p>
                        </article>
                    ))
                )}
            </div>
        </section>
    )
}
