
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between p-6">
        <h1 className="text-3xl font-bold text-cyan-400">
          Sparko
        </h1>
        <div className="space-x-4">
          <a href="/login">Log in</a>
          <a
            href="/signup"
            className="rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950"
          >
            Sign up
          </a>
        </div>
      </nav>

      <section className="mx-auto max-w-4xl px-6 py-32 text-center">
        <h2 className="text-5xl font-extrabold md:text-7xl">
          Homework, <span className="text-cyan-400">handled.</span>
        </h2>
        <p className="mt-6 text-lg text-slate-300">
          Your AI-powered homework assistant for maths,
          English and science.
        </p>
        <a
          href="/signup"
          className="mt-10 inline-block rounded-xl bg-cyan-400 px-8 py-4 font-bold text-slate-950"
        >
          Get started
        </a>
      </section>
    </main>
  );
}
