import './globals.css'
import Navbar from '../components/Navbar'

export const metadata = {
  title: 'SimpleSite',
  description: 'A clean and simple site with Next.js 15',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="pt-20 bg-gray-50 text-gray-900">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
