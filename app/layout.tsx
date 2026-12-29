import type { Metadata } from "next";
import "@fontsource-variable/source-serif-4/index.css";
import "./globals.css";

const title = "Mohammad · Software engineer";
const description = "I build reliable backend systems, developer tools, and intelligent software.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://mohammadhprp.ir"),
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://mohammadhprp.ir",
    images: [{ url: "/images/atelier/morning.webp", width: 1800, height: 600, alt: "A quiet morning by the mountains" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/atelier/morning.webp"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
