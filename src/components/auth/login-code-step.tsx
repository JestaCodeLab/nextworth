"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiFetch, ApiError } from "@/lib/api";
import type { SessionUser } from "@/lib/types";

// Matches the API's RESEND_COOLDOWN_MS (authController).
const RESEND_COOLDOWN_SECONDS = 60;

export interface LoginChallenge {
  challengeToken: string;
  maskedEmail: string;
}

/** The second step of signing in: the 6-digit code emailed after a correct password. */
export function LoginCodeStep({
  challenge,
  onVerified,
  onBack,
}: {
  challenge: LoginChallenge;
  onVerified: (user: SessionUser) => Promise<void>;
  onBack: () => void;
}) {
  const [code, setCode] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  // Starts running on arrival, since a code has just been sent.
  const [secondsLeft, setSecondsLeft] = useState(RESEND_COOLDOWN_SECONDS);

  const canSubmit = code.length === 6;

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;

    setVerifying(true);
    try {
      const { user } = await apiFetch<{ user: SessionUser }>("/auth/login/verify", {
        method: "POST",
        body: JSON.stringify({ challengeToken: challenge.challengeToken, code }),
      });
      await onVerified(user);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
      // 410: this attempt is dead, so only a fresh password sign-in can help.
      if (err instanceof ApiError && err.status === 410) onBack();
    } finally {
      setVerifying(false);
    }
  }

  async function handleResend() {
    setResending(true);
    try {
      await apiFetch("/auth/login/resend", {
        method: "POST",
        body: JSON.stringify({ challengeToken: challenge.challengeToken }),
      });
      setCode("");
      setSecondsLeft(RESEND_COOLDOWN_SECONDS);
      toast.success("We sent you a new code.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Couldn't send a new code.");
      // A failed email (502) still starts the server's cooldown.
      if (err instanceof ApiError && err.status === 502) setSecondsLeft(RESEND_COOLDOWN_SECONDS);
    } finally {
      setResending(false);
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight">Check your email</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Enter the 6-digit code we sent to <span className="font-medium text-foreground">{challenge.maskedEmail}</span>.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="login-code">Verification code</Label>
          <Input
            id="login-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="6-digit code"
            className="text-center text-lg tracking-[0.3em]"
          />
        </div>
        <Button type="submit" className="h-11 w-full text-base font-semibold" disabled={verifying || !canSubmit}>
          {verifying ? "Verifying..." : "Verify"}
        </Button>
      </form>

      <button
        type="button"
        onClick={handleResend}
        disabled={resending || secondsLeft > 0}
        className="mt-4 w-full cursor-pointer text-sm font-medium text-primary hover:underline disabled:cursor-default disabled:text-muted-foreground disabled:no-underline"
      >
        {resending
          ? "Sending..."
          : secondsLeft > 0
            ? `Resend code in ${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`
            : "Resend code"}
      </button>
      <button
        type="button"
        onClick={onBack}
        className="mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 py-1 text-sm text-muted-foreground hover:underline"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
        Back to sign in
      </button>
    </div>
  );
}
