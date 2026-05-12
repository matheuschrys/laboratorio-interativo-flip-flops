import { actionDescriptions } from "../data/lessons";
import type { FlipFlopAction, FlipFlopStep } from "../types/flipflop";

type StepExplanationProps = {
  steps: FlipFlopStep[];
  selectedPulse?: number;
  title?: string;
};

const actionHints: Record<FlipFlopAction, string> = {
  mantem: "Macete: se a acao e manter, copie o Q anterior para depois da borda.",
  set: "Macete: set sempre aponta para Q=1.",
  reset: "Macete: reset sempre aponta para Q=0.",
  comuta: "Macete: comutar e virar a chave. Se era 0 vira 1; se era 1 vira 0.",
  "copia-d": "Macete: no D, nem pense em Qa para decidir. Na borda, Q recebe D.",
  preset: "Macete: PRE ativo em 0 forca Q=1 antes da regra normal.",
  clear: "Macete: CLR ativo em 0 forca Q=0 antes da regra normal.",
  invalido: "Macete: em estado invalido, pare a conta e marque X ate o enunciado restaurar uma condicao valida.",
};

export function StepExplanation({ steps, selectedPulse, title = "Passo a passo" }: StepExplanationProps) {
  const visibleSteps = selectedPulse ? steps.filter((step) => step.pulse === selectedPulse) : steps;

  return (
    <section className="step-panel" aria-label={title}>
      <div className="section-heading compact">
        <p className="eyebrow">Raciocinio</p>
        <h2>{title}</h2>
      </div>

      <div className="explanation-helper" data-tooltip="Use este ritual em todos os exercicios de diagrama de tempo.">
        <strong>Ritual do pulso</strong>
        <p>1. Ache a borda ativa. 2. Leia as entradas exatamente ali. 3. Aplique a tabela. 4. Segure Q ate o proximo pulso.</p>
      </div>

      <div className="step-list">
        {visibleSteps.map((step) => (
          <article className="step-item" key={step.pulse}>
            <div>
              <span className="pulse-chip">Pulso {step.pulse}</span>
              <span className={`action-badge action-${step.action}`}>{actionDescriptions[step.action].label}</span>
            </div>
            <p>{step.explanation}</p>
            <p className="step-hint">{actionHints[step.action]}</p>
            <dl className="step-facts">
              <div>
                <dt>Q anterior</dt>
                <dd>{step.previousQ}</dd>
              </div>
              <div>
                <dt>Q depois</dt>
                <dd>{step.nextQ === "invalid" ? "X" : step.nextQ}</dd>
              </div>
              <div>
                <dt>Q barrado</dt>
                <dd>{step.qBar === "invalid" ? "X" : step.qBar}</dd>
              </div>
              {step.masterQ !== undefined ? (
                <div>
                  <dt>Mestre</dt>
                  <dd>{step.masterQ === "invalid" ? "X" : step.masterQ}</dd>
                </div>
              ) : null}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
