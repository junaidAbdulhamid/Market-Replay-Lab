import type { ReactNode } from "react";
import "./style.css";

export const metadata = { title: "Market Replay Lab" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header><strong>Market Replay Lab</strong><span>PAPER MODE</span></header>
        {children}
      </body>
    </html>
  );
}
