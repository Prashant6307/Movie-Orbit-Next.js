
"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useAuth, SignInButton, UserButton } from "@clerk/nextjs"
import { Menu, X, Search, Orbit } from "lucide-react"

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Movies", href: "/movies" },
    { name: "TV Shows", href: "/tv" },
    { name: "My List", href: "/my-list" },
]

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")
    const [mobileSearchQuery, setMobileSearchQuery] = useState("")

    const pathname = usePathname()
    const router = useRouter()
    const { isSignedIn } = useAuth()

    const isHome = pathname === "/"

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40)
        }

        handleScroll()
        window.addEventListener("scroll", handleScroll, { passive: true })

        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [])

    useEffect(() => {
        setMobileMenuOpen(false)
        setSearchOpen(false)
    }, [pathname])

    const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const query = searchQuery.trim()
        if (!query) return

        router.push(`/search?query=${encodeURIComponent(query)}`)
        setSearchQuery("")
        setSearchOpen(false)
    }

    const handleMobileSearch = (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        const query = mobileSearchQuery.trim()
        if (!query) return

        router.push(`/search?query=${encodeURIComponent(query)}`)
        setMobileSearchQuery("")
        setMobileMenuOpen(false)
    }

    const navbarStyle = isHome && !scrolled
        ? "bg-transparent border-transparent"
        : "bg-[#09090F]/90 border-white/10 shadow-lg backdrop-blur-xl"

    return (
        <header className={`fixed top-0 left-0 z-50 w-full border-b transition-all duration-300 ${navbarStyle}`}>
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <Orbit className="h-7 w-7 text-purple-500" />
                    <span className="text-xl font-bold tracking-tight text-white">
                        Movie <span className="text-purple-400">Orbit</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => {
                        const active = pathname === link.href

                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-sm font-medium transition-colors ${
                                    active
                                        ? "text-purple-400"
                                        : "text-zinc-400 hover:text-white"
                                }`}
                            >
                                {link.name}
                            </Link>
                        )
                    })}
                </div>

                {/* Desktop Actions */}
                <div className="hidden items-center gap-5 md:flex">
                    <div className="flex items-center">
                        {searchOpen && (
                            <form
                                onSubmit={handleSearch}
                                className="mr-2"
                            >
                                <input
                                    autoFocus
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) =>
                                        setSearchQuery(event.target.value)
                                    }
                                    placeholder="Search titles..."
                                    className="w-48 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-purple-500"
                                />
                            </form>
                        )}

                        <button
                            type="button"
                            onClick={() => setSearchOpen(!searchOpen)}
                            aria-label="Toggle search"
                            className="text-zinc-400 transition-colors hover:text-purple-400"
                        >
                            {searchOpen ? <X size={21} /> : <Search size={21} />}
                        </button>
                    </div>

                    {isSignedIn ? (
                        <UserButton />
                    ) : (
                        <SignInButton mode="modal">
                            <button className="rounded-full bg-purple-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500">
                                Sign In
                            </button>
                        </SignInButton>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="text-white md:hidden"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileMenuOpen}
                >
                    {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="border-t border-white/10 bg-[#11111A] px-5 py-6 md:hidden">
                    <div className="flex flex-col gap-5">

                        {/* Mobile Search */}
                        <form
                            onSubmit={handleMobileSearch}
                            className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3"
                        >
                            <Search size={18} className="text-zinc-400" />

                            <input
                                type="search"
                                value={mobileSearchQuery}
                                onChange={(event) =>
                                    setMobileSearchQuery(event.target.value)
                                }
                                placeholder="Search movies and shows..."
                                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500"
                            />
                        </form>

                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`text-sm font-medium transition-colors ${
                                    pathname === link.href
                                        ? "text-purple-400"
                                        : "text-zinc-300 hover:text-white"
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="border-t border-white/10 pt-4">
                            {isSignedIn ? (
                                <UserButton />
                            ) : (
                                <SignInButton mode="modal">
                                    <button className="w-full rounded-full bg-purple-600 py-2.5 text-sm font-semibold text-white hover:bg-purple-500">
                                        Sign In
                                    </button>
                                </SignInButton>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Navbar
