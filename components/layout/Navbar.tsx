
"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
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

    const pathname = usePathname()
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
    }, [pathname])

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
                    <Link
                        href="/search"
                        aria-label="Search movies and TV shows"
                        className="text-zinc-400 transition-colors hover:text-purple-400"
                    >
                        <Search size={21} />
                    </Link>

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

                        <Link
                            href="/search"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-2 text-sm text-zinc-300 hover:text-purple-400"
                        >
                            <Search size={18} />
                            Search
                        </Link>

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
