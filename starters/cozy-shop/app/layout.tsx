import "./globals.css";
import type { Metadata } from "next";
import { BasketProvider } from "../components/basket";
import { Chrome } from "../components/chrome";

export const metadata: Metadata = { title: "Bramble Preserves", description: "Small-batch jams. Sample content." };

// No data-palette: Village by day and Lantern at night follow the system.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-material="paper" suppressHydrationWarning>
      <body>
        <BasketProvider>
          <Chrome>{children}</Chrome>
        </BasketProvider>
      </body>
    </html>
  );
}
