"use client";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handlesubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || "Unable to login. Please try again.");
        setIsSubmitting(false);
        return;
      }
      if (data.user.role === "admin") {
        window.location.assign("/dashboard");
      } else {
        window.location.assign("/student");
      }
    } catch {
      setMessage("Unable to login");
      setIsSubmitting(false);
    }

    return 0;
  }
  return (
    <main className="flex min-h-dvh flex-1 items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary-light text-primary">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z" />
            </svg>
          </span>
          <span className="text-2xl font-bold tracking-tight">ClinicMS</span>
        </div>

        <section aria-labelledby="login-heading" className="card p-6 shadow-lg sm:p-8">
          <header className="mb-8 text-center">
            <h1 id="login-heading" className="text-2xl font-semibold tracking-tight">Welcome back</h1>
            <p className="mt-2 text-sm text-secondary">Sign in to your clinic management account.</p>
          </header>

          <form onSubmit={handlesubmit} className="space-y-5" aria-busy={isSubmitting}>
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium">Email address</label>
              <input
                id="email"
                name="email"
                className="input-field input-field-focus min-h-12 text-base placeholder:text-secondary"
                type="email"
                autoComplete="username"
                placeholder="you@example.com"
                required
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium">Password</label>
              <input
                id="password"
                name="password"
                className="input-field input-field-focus min-h-12 text-base placeholder:text-secondary"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                required
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
            </div>
            {message && (
              <p role="alert" className="rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-foreground">
                {message}
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary btn-primary-hover min-h-12 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </section>
        <p className="mt-6 text-center text-xs text-secondary">Clinic Management System</p>
      </div>
    </main>
  );
}
