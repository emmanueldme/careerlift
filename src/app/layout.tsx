import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "CareerLift",
  description:
    "AI CV and cover-letter coach for Nigerian graduates. Grounded, ATS-ready Markdown drafts.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <div className="app-shell">
          <header className="app-header">
            <div className="container">
              <p className="brand">CareerLift</p>
            </div>
          </header>
          <main id="main-content" className="app-main">
            <div className="container">{children}</div>
          </main>
          <footer className="app-footer">
            <div className="container">
              <span>CareerLift — Application foundation scaffold</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
