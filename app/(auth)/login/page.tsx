"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

const credentials = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = credentials.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid credentials");
      return;
    }

    setPending(true);
    const { error } =
      mode === "sign-in"
        ? await authClient.signIn.email(parsed.data)
        : await authClient.signUp.email({
            ...parsed.data,
            name: parsed.data.email.split("@")[0],
          });
    setPending(false);

    if (error) {
      toast.error(error.message ?? "Something went wrong");
      return;
    }

    toast.success(mode === "sign-in" ? "Signed in" : "Account created");
    router.push("/dashboard");
    router.refresh();
  }

  const isSignIn = mode === "sign-in";

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-6 px-6">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold">{isSignIn ? "Sign in" : "Create account"}</h1>
        <p className="text-muted-foreground text-sm">Email and password, backed by Better Auth.</p>
      </div>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
        />
        <input
          name="password"
          type="password"
          required
          minLength={8}
          placeholder="Password"
          className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
        />
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Please wait…" : isSignIn ? "Sign in" : "Create account"}
        </Button>
      </form>
      <Button
        type="button"
        variant="ghost"
        onClick={() => setMode(isSignIn ? "sign-up" : "sign-in")}
      >
        {isSignIn ? "Need an account? Sign up" : "Already have an account? Sign in"}
      </Button>
    </main>
  );
}
