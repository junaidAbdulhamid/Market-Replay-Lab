"use client";

import { useState, type FormEvent } from "react";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const signup = mode === "register";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (signup && form.get("password") !== form.get("confirm")) { setError("Passwords do not match."); return; }
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/auth/" + mode, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        const detail = body.detail;
        throw new Error(typeof detail === "string" ? detail : Array.isArray(detail) ? detail.map((item: { msg: string }) => item.msg).join(". ") : `Request failed (HTTP ${response.status})`);
      }
      const next = new URLSearchParams(location.search).get("next");
      location.assign(next?.startsWith("/") && !next.startsWith("//") ? next : "/");
    } catch (failure) {
      setError((failure as Error).message);
      setPending(false);
    }
  }

  return <>
    <link rel="stylesheet" href="/styles.css" />
    <main className="auth">
      <form className="auth-card" onSubmit={submit}>
        <div className="auth-brand"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.5 15H9.5" stroke="#E5E7EB" strokeWidth="2" /><path d="M9.5 15H21.5" stroke="#626B78" strokeWidth="2" />
          <path d="M9.5 15 13.5 7.5H21.5" stroke="#6B9EFF" strokeWidth="2" /></svg><strong>Market Replay Lab</strong></div>
        <h1>{signup ? "Create your account" : "Sign in"}</h1>
        <p className="mut">Historical research and simulated execution. No real-money trading.</p>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={320} /></label>
        <label>Password<input name="password" type="password" autoComplete={signup ? "new-password" : "current-password"}
          required minLength={signup ? 10 : 1} maxLength={1024} /></label>
        {signup && <label>Confirm password<input name="confirm" type="password" autoComplete="new-password" required minLength={10} maxLength={1024} /></label>}
        {signup && <small className="mut">At least 10 characters.</small>}
        {error && <p role="alert" className="auth-error">{error}</p>}
        <button className="btn pri" disabled={pending}>{pending ? "Please wait…" : signup ? "Create account" : "Sign in"}</button>
        <p className="mut">{signup ? <>Already have an account? <a href="/login">Sign in</a></> : <>New here? <a href="/signup">Create an account</a></>}</p>
      </form>
    </main>
  </>;
}
