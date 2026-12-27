import "./globals.css";
import type { Metadata } from "next";
import { GoozzProvider } from "@goozz-ui/ui";
import { Shell } from "../components/shell";

export const metadata: Metadata = { title: "Plot Book", description: "A community garden's jobs. Sample content." };

// No data-palette: Village by day and Lantern at night follow the system.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-material="plastic" suppressHydrationWarning>
      <body>
        <GoozzProvider density="compact">
          <Shell>{children}</Shell>
        </GoozzProvider>
      </body>
    </html>
  );
}
