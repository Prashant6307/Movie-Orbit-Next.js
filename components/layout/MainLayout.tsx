import type { ReactNode } from "react"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { Suspense } from "react"

const MainLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="flex flex-col flex-1">
            <Suspense fallback={<div className="h-20" />}>
                <Navbar />
            </Suspense>
            {children}
            <Footer />
        </div>
    )
}

export default MainLayout
