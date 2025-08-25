import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-700 text-white">
      <div className="max-w-4xl mx-auto px-6 py-24">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur" />
            <span className="text-xl font-semibold">SociaBoost AI</span>
          </div>
          <Link href="/dashboard" className="px-4 py-2 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-gray-100">Open App</Link>
        </header>

        <section className="mt-20">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">Grow faster on social with AI.</h1>
          <p className="mt-4 text-lg opacity-90">Generate posts, captions and hashtags in seconds. Plan and publish from one simple dashboard.</p>
          <div className="mt-10 flex gap-4">
            <Link href="/dashboard" className="px-6 py-3 bg-white text-indigo-700 rounded-xl font-semibold shadow hover:bg-gray-100">Try the Dashboard</Link>
            <a href="https://github.com" className="px-6 py-3 border border-white/60 rounded-xl">View Code (after sale)</a>
          </div>
        </section>
      </div>
    </main>
  )
}
