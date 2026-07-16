export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl w-full space-y-8">

        {/* Hero */}
        <div>
          <p className="text-blue-400 text-sm font-mono mb-2">Hello, Im</p>
          <h1 className="text-5xl font-bold">Devadathan Jijoy</h1>
          <p className="text-gray-400 text-xl mt-3">
            DevOps & Cloud Engineer · Building things that scale
          </p>
        </div>

        {/* About */}
        <div className="border-l-2 border-blue-500 pl-4">
          <p className="text-gray-300">
            B.Tech CS student passionate about infrastructure, automation, and
            shipping production-grade systems. Currently building MyDeploy —
            a portfolio served via Docker, CI/CD, and Fly.io.
          </p>
        </div>

        {/* Stack */}
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {["Next.js", "Docker", "GitHub Actions", "Fly.io", "Linux", "Git"].map(t => (
              <span key={t} className="bg-gray-800 text-blue-300 px-3 py-1 rounded-full text-sm font-mono">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Projects placeholder */}
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Projects</p>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
            <p className="font-semibold">MyDeploy</p>
            <p className="text-gray-400 text-sm mt-1">
              Portfolio-as-a-Service — containerised, CI/CD deployed, monitored.
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="flex gap-4 text-sm">
          <a href="https://github.com/YOUR_USERNAME" className="text-blue-400 hover:underline">GitHub</a>
          <a href="https://linkedin.com/in/YOUR_PROFILE" className="text-blue-400 hover:underline">LinkedIn</a>
          <a href="mailto:your@email.com" className="text-blue-400 hover:underline">Email</a>
        </div>

      </div>
    </main>
  )
}