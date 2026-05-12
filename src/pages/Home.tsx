import { ArrowRight, CircuitBoard } from "lucide-react";
import { navigationItems, type PageId } from "../components/Navbar";

type HomeProps = {
  onNavigate: (page: PageId) => void;
};

const introStats = [
  { label: "7 exercicios", value: "guiados" },
  { label: "15 questoes", value: "no quiz" },
  { label: "6 modos", value: "no simulador" },
];

export function Home({ onNavigate }: HomeProps) {
  const cards = navigationItems.filter((item) => item.id !== "home");

  return (
    <div className="home-page">
      <section className="hero-band">
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">Circuitos Sequenciais</p>
            <h1>Laboratorio Interativo de Flip-Flops</h1>
            <p className="subtitle">
              Aprenda Circuitos Sequenciais resolvendo diagramas de tempo passo a passo.
            </p>
            <button
              className="primary-button"
              type="button"
              onClick={() => onNavigate("simulator")}
              data-tooltip="Use para testar entradas e ver Q mudando somente na borda ativa."
            >
              <CircuitBoard aria-hidden="true" size={20} />
              Abrir simulador
            </button>
          </div>

          <div className="bench-preview" aria-label="Previa de bancada digital">
            <div className="scope-screen">
              <span>CLK</span>
              <svg viewBox="0 0 320 120" role="img" aria-label="Ondas digitais de exemplo">
                <polyline points="0,90 35,90 35,32 70,32 70,90 120,90 120,32 155,32 155,90 210,90 210,32 245,32 245,90 320,90" />
                <polyline className="scope-input" points="0,95 60,95 60,42 150,42 150,95 235,95 235,42 320,42" />
                <polyline className="scope-output" points="0,96 120,96 120,38 210,38 210,96 320,96" />
              </svg>
            </div>
            <div className="bench-stats">
              {introStats.map((item) => (
                <div key={item.label}>
                  <strong>{item.label}</strong>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="card-grid home-grid" aria-label="Acessos da aplicacao">
        {cards.map((item) => {
          const Icon = item.icon;
          return (
            <button
              className="home-card"
              type="button"
              key={item.id}
              onClick={() => onNavigate(item.id)}
              data-tooltip={`Ir para ${item.label.toLowerCase()}.`}
            >
              <Icon aria-hidden="true" size={24} />
              <span>{item.label}</span>
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          );
        })}
      </section>
    </div>
  );
}
