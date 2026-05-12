import { useEffect, useMemo, useState } from "react";
import { Layout } from "./components/Layout";
import { type PageId, navigationItems } from "./components/Navbar";
import { Concepts } from "./pages/Concepts";
import { Exercises } from "./pages/Exercises";
import { Home } from "./pages/Home";
import { Method } from "./pages/Method";
import { QuizPage } from "./pages/QuizPage";
import { Simulator } from "./pages/Simulator";
import { Tables } from "./pages/Tables";

const pageIds = navigationItems.map((item) => item.id);
type ThemeMode = "light" | "dark";

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace("#", "");
  return pageIds.includes(hash as PageId) ? (hash as PageId) : "home";
}

function getInitialTheme(): ThemeMode {
  const storedTheme = window.localStorage.getItem("lab-theme");
  if (storedTheme === "light" || storedTheme === "dark") return storedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getPageFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("lab-theme", theme);
  }, [theme]);

  const page = useMemo(() => {
    switch (currentPage) {
      case "concepts":
        return <Concepts />;
      case "tables":
        return <Tables />;
      case "method":
        return <Method />;
      case "simulator":
        return <Simulator />;
      case "exercises":
        return <Exercises />;
      case "quiz":
        return <QuizPage />;
      case "home":
      default:
        return <Home onNavigate={navigate} />;
    }
  }, [currentPage]);

  function navigate(pageId: PageId) {
    window.location.hash = pageId;
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return (
    <Layout currentPage={currentPage} onNavigate={navigate} theme={theme} onToggleTheme={toggleTheme}>
      {page}
    </Layout>
  );
}
