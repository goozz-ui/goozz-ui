import "./globals.css";
import type { Metadata } from "next";
import { Chrome } from "../components/chrome";
import { Paper } from "../components/paper";

export const metadata: Metadata = { title: "Fern Hollow Pottery", description: "A small pottery studio. Sample content." };

// No data-palette: Village by day and Lantern at night follow the system.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-material="paper" suppressHydrationWarning>
      <body>
        <Paper />
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
