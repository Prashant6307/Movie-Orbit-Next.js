import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import MainLayout from '@/components/layout/MainLayout'

const spaceGrotesk = Space_Grotesk({
	variable: '--font-heading',
	subsets: ['latin'],
})

const inter = Inter({
	variable: '--font-body',
	subsets: ['latin'],
})

export const metadata: Metadata = {
	title: {
		default: 'Movie Orbit | Discover Your Next Favorite',
		template: '%s | Movie Orbit',
	},
	description:
		'Explore movies and TV shows, discover trending titles, watch trailers, and build your personal watchlist with Movie Orbit.',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			lang="en"
			className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
		>
			<body className="min-h-screen flex flex-col bg-[#09090F] text-[#F5F5F5]">
				<ClerkProvider>
					<MainLayout >
						{children}
					</MainLayout>
				</ClerkProvider>
			</body>
		</html>
	)
}