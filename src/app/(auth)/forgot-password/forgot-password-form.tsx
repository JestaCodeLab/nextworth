"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Turnstile, TURNSTILE_ENABLED } from "@/components/auth/turnstile";
import { Label } from "@/components/ui/label";
import { IconInput } from "@/components/auth/icon-input";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const canSubmit = Boolean(email) && (!TURNSTILE_ENABLED || Boolean(turnstileToken));

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;
    toast.info("Password reset isn't wired up yet in this build — this screen is a placeholder for that flow.");
  }

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight">Reset your password</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Enter your email and we&apos;ll send you a link to reset your password.
      </p>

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
        <Turnstile onToken={setTurnstileToken} />
        <Button type="submit" className="h-11 w-full text-base font-semibold" disabled={!canSubmit}>
          Send Reset Link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Remember your password?{" "}
        <Link href="/sign-in" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
