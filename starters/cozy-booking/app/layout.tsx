import "./globals.css";
import type { Metadata } from "next";
import { Chrome } from "../components/chrome";

export const metadata: Metadata = { title: "Willow Cycle Repair", description: "Book a repair time. Sample content." };

// No data-palette: Village by day and Lantern at night follow the system.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-material="paper" suppressHydrationWarning>
      <body>
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
