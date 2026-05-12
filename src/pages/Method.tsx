import { calculateFlipFlopOutput } from "../logic/flipflopEngine";
import { buildSignalsForConfig } from "../logic/waveformUtils";
import { methodSteps } from "../data/lessons";
import type { CalculationConfig } from "../types/flipflop";
import { StepExplanation } from "../components/StepExplanation";
import { WaveformViewer } from "../components/WaveformViewer";

const guidedConfig: CalculationConfig = {
  type: "JK",
  edge: "rising",
  initialState: "reset",
  pulses: [
    { J: 1, K: 0 },
    { J: 0, K: 0 },
    { J: 1, K: 1 },
    { J: 0, K: 1 },
  ],
};

const guidedResult = calculateFlipFlopOutput(guidedConfig);

export function Method() {
  return (
    <div className="content-stack">
      <section className="page-intro">
        <p className="eyebrow">Metodo de resolucao</p>
        <h1>Como resolver qualquer diagrama de tempo</h1>
        <p>
          O segredo e reduzir o desenho a uma lista de decisões. Cada borda ativa vira uma pergunta: quais entradas eu
          leio agora e o que a tabela manda fazer?
        </p>
        <div className="key-strip" aria-label="Pontos mais importantes do metodo">
          <span className="key-chip key-blue">Borda decide quando</span>
          <span className="key-chip key-green">Tabela decide como</span>
          <span className="key-chip key-amber">Q segura o valor entre pulsos</span>
        </div>
      </section>

      <section className="method-grid method-timeline">
        {methodSteps.map((step, index) => (
          <article className="method-step" key={step}>
            <span>{index + 1}</span>
            <p>{step}</p>
          </article>
        ))}
      </section>

      <section className="method-lanes" aria-label="Etapas do raciocinio">
        <article className="method-lane edge">
          <strong>1. Localizar</strong>
          <p>Tipo do flip-flop, borda ativa e estado inicial.</p>
        </article>
        <article className="method-lane read">
          <strong>2. Ler</strong>
          <p>Entradas somente no instante da borda marcada.</p>
        </article>
        <article className="method-lane draw">
          <strong>3. Desenhar</strong>
          <p>Atualize Q e mantenha a linha reta ate a proxima borda.</p>
        </article>
      </section>

      <section className="full-band">
        <div className="section-heading">
          <p className="eyebrow">Exemplo guiado</p>
          <h2>JK, estado inicial Reset, borda positiva</h2>
          <p>
            A sequencia foi escolhida para passar por set, manter, comutar e resetar. Observe que Q fica constante
            entre uma borda ativa e a proxima.
          </p>
        </div>

        <WaveformViewer
          signals={buildSignalsForConfig(guidedConfig, guidedResult.steps, { includeOutput: true })}
          edge={guidedConfig.edge}
          pulseCount={guidedConfig.pulses.length}
          pulseActions={guidedResult.steps.map((step) => step.action)}
        />

        <StepExplanation steps={guidedResult.steps} title="Leitura pulso a pulso" />
      </section>
    </div>
  );
}
