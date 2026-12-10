
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        if (error.code === "email_not_confirmed") {
          setMessage("Please confirm your email before logging in.");
        } else {
          setMessage(error.message);
        }
        return;
      }

      if (!data.user || !data.user.email_confirmed_at) {
        await supabase.auth.signOut();
        setMessage("Please confirm your email before logging in.");
        return;
      }

      window.location.href = "/dashboard";
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-5 text-white">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8">
        <Link href="/" className="text-3xl font-bold text-cyan-400">
          Taskora
        </Link>

        <h1 className="mt-8 text-3xl font-bold">Welcome back!</h1>

        <p className="mt-2 text-slate-400">
          Log in to continue your homework.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block">Email address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="mb-2 block">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-cyan-400 p-4 font-bold text-slate-950 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        {message && (
          <p className="mt-4 text-sm text-red-400">{message}</p>
        )}

        <p className="mt-6 text-center text-slate-400">
          Don't have an account?{" "}
          <Link href="/signup" className="text-cyan-400">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
