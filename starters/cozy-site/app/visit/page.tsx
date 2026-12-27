"use client";
import { useState } from "react";
import { Button, Field, FieldControl, FieldLabel, Input, Textarea } from "@goozz-ui/ui";

export default function Visit() {
  const [sent, setSent] = useState(false);
  const handleSend = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Send this to your own endpoint.
    setSent(true);
  };
  return (
    <main id="main" className="mx-auto grid w-full max-w-5xl content-start gap-10 px-4 pb-20 pt-10 sm:pt-16 md:grid-cols-[5fr_6fr]">
      <div>
        <h1 className="text-4xl leading-tight [font-family:var(--gz-font-family-display)] sm:text-5xl">Come by the studio</h1>
        <address className="mt-6 not-italic leading-relaxed">
          12 Sample Lane<br />
          Behind the old bakery<br />
          Exampleton
        </address>
        <p className="mt-4 max-w-[34ch] text-[var(--gz-text-muted)]">Ring the small bell. If the kiln is on, we may take a minute to hear it.</p>
      </div>
      <form onSubmit={handleSend} className="grid content-start gap-5">
        <Field required>
          <FieldLabel>Your name</FieldLabel>
          <FieldControl><Input name="name" autoComplete="name" required /></FieldControl>
        </Field>
        <Field required>
          <FieldLabel>Email</FieldLabel>
          <FieldControl><Input name="email" type="email" autoComplete="email" required /></FieldControl>
        </Field>
        <Field required>
          <FieldLabel>What would you like to make?</FieldLabel>
          <FieldControl><Textarea name="message" rows={4} required /></FieldControl>
        </Field>
        <Button type="submit" className="justify-self-start">Send message</Button>
        <p role="status">{sent && "Nothing was sent: connect handleSend in app/visit/page.tsx."}</p>
      </form>
    </main>
  );
}
