"use client";
import { useState } from "react";
import { Button, Field, FieldControl, FieldLabel, Input, Switch } from "@goozz-ui/ui";

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Save these settings to your own backend.
    setSaved(true);
  };
  return (
    <>
      <h1 className="mb-5 text-3xl [font-family:var(--gz-font-family-display)]">Settings</h1>
      <form onSubmit={handleSave} onChange={() => setSaved(false)} className="grid max-w-md gap-5">
        <Field>
          <FieldLabel>Your name</FieldLabel>
          <FieldControl><Input name="name" autoComplete="name" defaultValue="Sample Gardener" /></FieldControl>
        </Field>
        <label className="flex min-h-11 items-center justify-between gap-4">
          <span>Weekly email<span className="block text-sm text-[var(--gz-text-muted)]">The jobs for the week, every Monday.</span></span>
          <Switch name="weekly" defaultChecked onCheckedChange={() => setSaved(false)} />
        </label>
        <Button type="submit" className="justify-self-start">Save</Button>
        <p role="status">{saved && "Saved on this page only: connect handleSave in app/settings/page.tsx."}</p>
      </form>
    </>
  );
}
