"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Turnstile, TURNSTILE_ENABLED } from "@/components/auth/turnstile";
import { Label } from "@/components/ui/label";
import { IconInput, PasswordInput } from "@/components/auth/icon-input";
import { SocialButtons } from "@/components/auth/social-buttons";
import { LoginCodeStep, type LoginChallenge } from "@/components/auth/login-code-step";
import { apiFetch, ApiError } from "@/lib/api";
import { onboardingStepPath } from "@/lib/onboarding";
import { useSession } from "@/hooks/use-session";
import type { SessionUser } from "@/lib/types";

export function SignInForm() {
  const router = useRouter();
  const { refresh } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [challenge, setChallenge] = useState<LoginChallenge | null>(null);

  const canSubmit = Boolean(email && password) && (!TURNSTILE_ENABLED || Boolean(turnstileToken));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;

    setSubmitting(true);
    try {
      setChallenge(
        await apiFetch<LoginChallenge>("/auth/login", {
          method: "POST",
          body: JSON.stringify({ email, password, turnstileToken }),
        }),
      );
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
      setTurnstileKey((k) => k + 1);
    }
  }

  async function handleVerified(user: SessionUser) {
    await refresh();
    if (user.role === "admin") {
      router.push("/admin");
    } else if (user.role === "merchant") {
      router.push(user.merchantContactVerified ? "/merchant/redeem" : "/merchant-verify-contact");
    } else {
      router.push(onboardingStepPath(user.onboardingStep));
    }
  }

  if (challenge) {
    return (
      <LoginCodeStep
        challenge={challenge}
        onVerified={handleVerified}
        onBack={() => {
          setChallenge(null);
          setPassword("");
        }}
      />
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
      <p className="mt-1 text-sm text-muted-foreground">Sign in to continue to your Nexworth account.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email address</Label>
          <IconInput
            icon={Mail}
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link href="/forgot-password" className="text-xs font-medium text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Turnstile key={turnstileKey} onToken={setTurnstileToken} />
        <Button type="submit" className="h-11 w-full text-base font-semibold" disabled={submitting || !canSubmit}>
          {submitting ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      <SocialButtons variant="in" />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link href="/sign-up" className="font-medium text-primary hover:underline">
          Sign up
        </Link>
      </p>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        Own a business?{" "}
        <Link href="/merchant-signup" className="font-medium text-primary hover:underline">
          Register as a merchant
        </Link>
      </p>
    </div>
  );
}
