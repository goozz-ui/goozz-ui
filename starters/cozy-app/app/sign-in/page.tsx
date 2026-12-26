"use client";
import { useState } from "react";
import Link from "next/link";
import { Button, Card, Field, FieldControl, FieldLabel, Input } from "@goozz-ui/ui";
import { Sprout } from "@goozz-ui/icons";

export default function SignIn() {
  const [tried, setTried] = useState(false);
  const handleSignIn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Call your auth provider here.
    setTried(true);
  };
  return (
    <main id="main" className="mx-auto grid min-h-dvh w-full max-w-sm content-center gap-5 px-4 py-10">
      <div>
        <Sprout aria-hidden size={32} />
        <h1 className="mt-3 text-3xl [font-family:var(--gz-font-family-display)]">Sign in to Plot Book</h1>
        <p className="text-[var(--gz-text-muted)]">For the people who look after the beds.</p>
      </div>
      <Card>
        <form onSubmit={handleSignIn} className="grid gap-4">
          <Field required>
            <FieldLabel>Email</FieldLabel>
            <FieldControl><Input name="email" type="email" autoComplete="username" required /></FieldControl>
          </Field>
          <Field required>
            <FieldLabel>Password</FieldLabel>
            <FieldControl><Input name="password" type="password" autoComplete="current-password" required /></FieldControl>
          </Field>
          <Button type="submit">Sign in</Button>
          <p role="status" className="text-sm">{tried && "Nothing was sent. "}Sign-in is not connected yet.</p>
        </form>
      </Card>
      <Button asChild variant="ghost" className="justify-self-start"><Link href="/">Look around first</Link></Button>
    </main>
  );
}
