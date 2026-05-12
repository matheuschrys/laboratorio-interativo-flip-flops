import { Search } from "lucide-react";
import { actionDescriptions } from "../data/lessons";
import type { EdgeType, FlipFlopStep, FlipFlopType } from "../types/flipflop";

type PulseInspectorProps = {
  step?: FlipFlopStep;
  edge: EdgeType;
  type: FlipFlopType;
};

export function PulseInspector({ step, edge, type }: PulseInspectorProps) {
  const activeEdge = edge === "rising" ? "subida" : "descida";
  const ignoredEdge = edge === "rising" ? "descida" : "subida";

  if (!step) {
    return (
      <section className="inspector empty">
        <Search aria-hidden="true" size={20} />
        <p>Clique em um pulso no diagrama para ver a leitura daquele instante.</p>
      </section>
    );
  }

  const inputText = Object.entries(step.inputs)
    .map(([key, value]) => `${key}=${value}`)
    .join(", ");

  return (
    <section className="inspector">
      <div className="section-heading compact">
        <p className="eyebrow">Pulso selecionado</p>
        <h2>Pulso {step.pulse}</h2>
      </div>
      <p>
        Este flip-flop {type} usa borda de {activeEdge}. A borda de {ignoredEdge} aparece no clock, mas nao altera Q.
      </p>
      <p>
        Entradas lidas: <strong>{inputText}</strong>
      </p>
      <p>
        Acao: <span className={`action-badge action-${step.action}`}>{actionDescriptions[step.action].label}</span>
      </p>
      <p>{step.explanation}</p>
    </section>
  );
}
