"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const nextPath = searchParams.get("next") || "/dashboard/subsidiaries";

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    const expectedPassword = process.env.ADMIN_PASSWORD || process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "verscom2026";

    if (password !== expectedPassword) {
      setError("Incorrect password.");
      setLoading(false);
      return;
    }

    document.cookie = "verscom-admin-auth=true; path=/; max-age=3600";
    router.replace(nextPath);
    setLoading(false);
  };

  useEffect(() => {
    if (document.cookie.includes("verscom-admin-auth=true")) {
      router.replace(nextPath);
    }
  }, [nextPath, router]);

  return (
    <section className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-4 py-24">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <p className="text-[#d4af37] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Admin Access</p>
        <h1 className="font-serif text-3xl text-[#0a192f] font-bold">Sign in to manage content</h1>
        <p className="text-gray-600 mt-3">Use the admin password configured in your environment.</p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-[#0a192f] mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Enter admin password"
              autoFocus
            />
          </div>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0a192f] text-white font-medium px-5 py-2.5 rounded-md hover:bg-[#0a192f]/90 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </section>
  );
}
