import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contractor Time Billing Verifier",
  description: "Cross-reference contractor time entries with Git commits, Slack activity, and other work indicators to detect billing discrepancies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="78204956-df62-4e3b-9da6-acd11d23cdaf"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
