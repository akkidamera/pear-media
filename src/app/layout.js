import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Pear Media AI Tool',
  description: 'AI Image and Text Generation Prototype',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 antialiased`}>
        
        <nav className="bg-white border-b border-slate-200 py-4 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
            <span className="text-xl font-bold text-blue-600 tracking-tight">
              PEAR<span className="text-slate-800">MEDIA</span> AI
            </span>
            <div className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-500">
              Prototype v1.0
            </div>
          </div>
        </nav>

         
        <main>
          {children}
        </main>

         
        <footer className="mt-20 py-10 border-t border-slate-200 bg-white text-center text-slate-500 text-sm">
          <p>© 2026 Pear Media Assignment - Built with Next.js & OpenAI</p>
        </footer>
      </body>
    </html>
  )
}