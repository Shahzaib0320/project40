import Image from 'next/image'
import Container from '../components/Container'

const HomePage = () => {
  return (
    <div>
      <div className="relative h-[70vh] w-full">
        <Image
          src="/blog.webp"
          alt="Home Hero"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to SimpleSite</h1>
            <p className="text-lg md:text-xl">Clean, fast and modern — built with Next.js 15 and Tailwind CSS.</p>
          </div>
        </div>
      </div>

      <Container>
        <section className="my-16 text-center">
          <h2 className="text-3xl font-semibold mb-4">Fast, Modern & Lightweight</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            This is a professional starter site with only the essentials — no extra dependencies,
            just solid performance and a clean look.
          </p>
        </section>
      </Container>
    </div>
  )
}

export default HomePage
