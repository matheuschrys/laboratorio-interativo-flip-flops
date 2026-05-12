import type { ReactNode } from "react";
import { Navbar, type PageId } from "./Navbar";

type LayoutProps = {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  children: ReactNode;
};

export function Layout({ currentPage, onNavigate, theme, onToggleTheme, children }: LayoutProps) {
  return (
    <div className="app-shell">
      <Navbar currentPage={currentPage} onNavigate={onNavigate} theme={theme} onToggleTheme={onToggleTheme} />
      <main className="page-shell">{children}</main>
    </div>
  );
}
