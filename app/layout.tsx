import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VPN Bypass Tester — Crowdsourced VPN Block Detection",
  description: "Find out which VPN providers and configurations successfully bypass government and corporate blocks in your region. Crowdsourced reliability scores updated in real time."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0a4eb7e2-2f47-4943-9ad3-45db22f283e1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
