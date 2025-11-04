import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "McDonald's AI Agent",
  description: "Chat with an AI assistant for McDonald's menu, nutrition, and recommendations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <header className="app-header">
            <div className="brand">
              <span className="gold-arch">M</span>
              <span className="brand-text">cDonald's Agent</span>
            </div>
          </header>
          <main className="app-main">{children}</main>
          <footer className="app-footer">Not affiliated with McDonald's. Menu examples only.</footer>
        </div>
      </body>
    </html>
  );
}
