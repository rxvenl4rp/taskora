
import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-cyan-400">
          Sparko
        </h1>
        <span className="text-slate-400">Student dashboard</span>
      </header>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-4xl font-bold">
          Welcome to Sparko!
        </h2>
        <p className="mt-3 text-slate-400">
          Your homework workspace starts here.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ["Maths", "Practise and manage maths homework."],
            ["English", "Work on reading and writing tasks."],
            ["Science", "Explore science assignments."],
          ].map(([subject, description]) => (
            <div
              key={subject}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <h3 className="text-2xl font-bold">{subject}</h3>
              <p className="mt-3 text-slate-400">{description}</p>
            </div>
          ))}
        </div>

        <Link
          href="/"
          className="mt-10 inline-block text-cyan-400"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}
