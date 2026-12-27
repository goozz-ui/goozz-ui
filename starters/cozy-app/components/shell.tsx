"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppShell, Button, Sidebar } from "@goozz-ui/ui";
import { Sprout } from "@goozz-ui/icons";

const links = [
  { label: "This week", href: "/" },
  { label: "Jobs", href: "/jobs" },
  { label: "Settings", href: "/settings" },
  { label: "Sign in", href: "/sign-in" },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  if (path === "/sign-in") return <>{children}</>;
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col p-2 sm:p-5">
      <AppShell
        className="flex-1 content-start"
        sidebarOpen={open}
        onSidebarOpenChange={setOpen}
        toolbar={<div role="banner" className="inline-flex items-center gap-2 text-lg"><Sprout aria-hidden />Plot Book</div>}
        sidebar={
          <Sidebar aria-label="Main">
            {links.map((l) => (
              <Button key={l.href} asChild variant={l.href === path ? "secondary" : "ghost"}>
                <Link href={l.href} aria-current={l.href === path ? "page" : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
              </Button>
            ))}
          </Sidebar>
        }
      >
        <main id="main" className="min-w-0 py-4 sm:px-2">{children}</main>
      </AppShell>
      <footer className="mt-4 px-2 text-sm text-[var(--gz-text-muted)]">Sample content. Replace it with yours.</footer>
    </div>
  );
}
