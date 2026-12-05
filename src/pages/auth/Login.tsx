import { Button, Card, Input, Link } from "@keenvector/kvcl";
import { useState, type FormEvent } from "react";
import { Seo } from "../../components/Seo";
import { env } from "../../config/env";
import { continueToBusinessAdmin, login } from "../../services/api/auth";

/** Google's "G" mark, in Google's own colours as its branding rules require. */
function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-4 w-4" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(undefined);
    setSubmitting(true);
    try {
      const session = await login({ email, password });
      // Stays "submitting" while the browser moves to business-admin.
      await continueToBusinessAdmin(session);
    } catch {
      setError("We couldn't sign you in with those details. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <>
      <Seo title="Log in" description="Log in to your KeenVector account." />
      <Card>
        <h1 className="font-display text-2xl font-bold text-white">Log in</h1>
        {env.googleSignIn ? (
          <>
            {/* A full navigation through business-admin's /api (edge-gateway): the sign-in
                must start on the host Google calls back to, because its state cookie
                is host-only. edge-gateway redirects to Google, then lands the
                user signed in on business-admin (or its /signup/google). */}
            <Button
              as="a"
              href={`${env.businessAdminBaseUrl}/api/auth/google/start`}
              variant="secondary"
              className="mt-6 w-full gap-2"
            >
              <GoogleMark />
              Continue with Google
            </Button>
            <div className="mt-5 flex items-center gap-3 text-xs text-ink-400" aria-hidden="true">
              <span className="h-px flex-1 bg-ink-700" />
              or
              <span className="h-px flex-1 bg-ink-700" />
            </div>
          </>
        ) : null}
        <form className={env.googleSignIn ? "mt-5 space-y-5" : "mt-6 space-y-5"} onSubmit={handleSubmit} noValidate>
          <Input
            label="Email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
          <Input
            label="Password"
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />
          {error ? <p className="text-sm text-red-400">{error}</p> : null}
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Signing in…" : "Log in"}
          </Button>
        </form>
        <div className="mt-6 flex items-center justify-between text-sm text-ink-400">
          <Link to="/forgot-password" className="hover:text-white">
            Forgot password?
          </Link>
          <Link to="/register" className="hover:text-white">
            Create an account
          </Link>
        </div>
      </Card>
    </>
  );
}
