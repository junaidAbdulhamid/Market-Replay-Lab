import type { ReactNode } from "react";
import "./style.css";

export const metadata = { title: "Market Replay Lab" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="masthead">
          <strong><svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M3 20 9 9l5 8 5-11 6 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>Market Replay Lab</strong>
          <span className="paper-mode">PAPER MODE</span>
        </header>
        {children}
      </body>
    </html>
  );
}
