import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tractor Restoration Project',
  description: 'Documenting the restoration of a Ford 8N tractor and a tractor scoop',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <nav className="bg-green-800 text-white shadow-md">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">
                🚜 Tractor Restoration Project
              </h1>
              <div className="space-x-6">
                <a href="/" className="hover:text-green-200">Home</a>
                <a href="/gallery" className="hover:text-green-200">Gallery</a>
              </div>
            </div>
          </div>
        </nav>
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="bg-gray-800 text-white mt-16 py-6">
          <div className="container mx-auto px-4 text-center">
            <p>Restoring history, one bolt at a time</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
