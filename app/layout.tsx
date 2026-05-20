import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuickBooks Invoice Payment Predictor",
  description: "Predict when customers will pay overdue invoices using AI-powered payment pattern analysis."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="83f93c0f-07f3-44ef-9266-af507f35daed"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
