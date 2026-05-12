import {
  Activity,
  Brain,
  ClipboardCheck,
  FlaskConical,
  Home,
  ListChecks,
  Moon,
  Route,
  Sun,
  Table2,
} from "lucide-react";

export type PageId =
  | "home"
  | "concepts"
  | "tables"
  | "method"
  | "simulator"
  | "exercises"
  | "quiz";

export const navigationItems: Array<{
  id: PageId;
  label: string;
  icon: typeof Home;
}> = [
  { id: "home", label: "Inicio", icon: Home },
  { id: "concepts", label: "Conceitos", icon: FlaskConical },
  { id: "tables", label: "Tabelas", icon: Table2 },
  { id: "method", label: "Metodo", icon: Route },
  { id: "simulator", label: "Simulador", icon: Activity },
  { id: "exercises", label: "Exercicios", icon: ClipboardCheck },
  { id: "quiz", label: "Quiz", icon: Brain },
];

type NavbarProps = {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

export function Navbar({ currentPage, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return (
    <header className="navbar">
      <button
        className="brand"
        type="button"
        onClick={() => onNavigate("home")}
        data-tooltip="Volta para a bancada inicial do laboratorio."
      >
        <ListChecks aria-hidden="true" size={22} />
        <span>Lab Flip-Flops</span>
      </button>

      <nav className="nav-scroll" aria-label="Navegacao principal">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              className={`nav-link ${currentPage === item.id ? "active" : ""}`}
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={currentPage === item.id ? "page" : undefined}
              data-tooltip={`Abrir ${item.label.toLowerCase()}.`}
            >
              <Icon aria-hidden="true" size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
        data-tooltip={theme === "dark" ? "Alterna para uma bancada clara." : "Alterna para uma bancada escura."}
      >
        <ThemeIcon aria-hidden="true" size={18} />
        <span>{theme === "dark" ? "Claro" : "Escuro"}</span>
      </button>
    </header>
  );
}
