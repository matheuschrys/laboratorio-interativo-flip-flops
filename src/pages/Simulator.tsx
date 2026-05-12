import { useEffect, useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { FlipFlopSelector } from "../components/FlipFlopSelector";
import { PulseInspector } from "../components/PulseInspector";
import { SignalRow } from "../components/SignalRow";
import { WaveformViewer } from "../components/WaveformViewer";
import { calculateFlipFlopOutput } from "../logic/flipflopEngine";
import { buildSignalsForConfig, createDefaultPulses, getInputKeys } from "../logic/waveformUtils";
import type { Bit, CalculationConfig, EdgeType, FlipFlopType, InitialState, PulseInputs } from "../types/flipflop";

export function Simulator() {
  const [type, setType] = useState<FlipFlopType>("JK");
  const [edge, setEdge] = useState<EdgeType>("rising");
  const [initialState, setInitialState] = useState<InitialState>("reset");
  const [pulses, setPulses] = useState<PulseInputs[]>(() => createDefaultPulses("JK", 5));
  const [selectedPulse, setSelectedPulse] = useState(1);

  const inputKeys = getInputKeys(type);

  useEffect(() => {
    setPulses(createDefaultPulses(type, 5));
    setSelectedPulse(1);
  }, [type]);

  const config: CalculationConfig = useMemo(
    () => ({ type, edge, initialState, pulses }),
    [type, edge, initialState, pulses]
  );
  const result = useMemo(() => calculateFlipFlopOutput(config), [config]);
  const signals = useMemo(
    () =>
      buildSignalsForConfig(config, result.steps, {
        includeOutput: true,
        includeMaster: type === "JK_MASTER_SLAVE",
      }),
    [config, result.steps, type]
  );
  const selectedStep = result.steps.find((step) => step.pulse === selectedPulse);

  function updatePulse(index: number, key: keyof PulseInputs, value: Bit) {
    setPulses((current) =>
      current.map((pulse, pulseIndex) => (pulseIndex === index ? { ...pulse, [key]: value } : pulse))
    );
  }

  function addPulse() {
    setPulses((current) => {
      const defaults = createDefaultPulses(type, current.length + 1);
      return [...current, { ...defaults[defaults.length - 1] }];
    });
  }

  function removePulse() {
    setPulses((current) => {
      const next = current.length > 1 ? current.slice(0, -1) : current;
      setSelectedPulse(Math.min(selectedPulse, next.length));
      return next;
    });
  }

  const qValues = result.steps.map((step) => step.nextQ);

  return (
    <div className="content-stack">
      <section className="page-intro">
        <p className="eyebrow">Simulador</p>
        <h1>Edite os pulsos e acompanhe Q</h1>
        <p>
          Escolha o tipo de flip-flop, a borda ativa e o estado inicial. O motor calcula Q e explica cada pulso como em
          uma resolucao no papel.
        </p>
        <div className="key-strip" aria-label="Destaques do simulador">
          <span className="key-chip key-blue">Bordas ignoradas ficam tracejadas</span>
          <span className="key-chip key-green">Q calculado aparece como onda</span>
          <span className="key-chip key-amber">Clique no pulso para entender</span>
        </div>
      </section>

      <section className="simulator-layout">
        <div className="control-panel">
          <div className="lab-note">
            <strong>Bancada</strong>
            <p>Ajuste uma chave por vez e observe se Q muda no pulso certo.</p>
          </div>

          <FlipFlopSelector value={type} onChange={setType} />

          <label className="field">
            <span>Borda ativa</span>
            <select value={edge} onChange={(event) => setEdge(event.target.value as EdgeType)}>
              <option value="rising">Positiva, subida</option>
              <option value="falling">Negativa, descida</option>
            </select>
          </label>

          <label className="field">
            <span>Estado inicial</span>
            <select value={initialState} onChange={(event) => setInitialState(event.target.value as InitialState)}>
              <option value="reset">Reset: Q=0</option>
              <option value="set">Set: Q=1</option>
            </select>
          </label>

          <div className="button-row">
            <button className="secondary-button" type="button" onClick={addPulse}>
              <Plus aria-hidden="true" size={18} />
              Pulso
            </button>
            <button className="ghost-button" type="button" onClick={removePulse}>
              <Trash2 aria-hidden="true" size={18} />
              Remover
            </button>
          </div>
        </div>

        <div className="input-editor">
          <div className="section-heading compact">
            <p className="eyebrow">Entradas por pulso</p>
            <h2>Valores lidos na borda</h2>
          </div>
          <p className="editor-note">Cada bloco abaixo representa uma amostra no instante do pulso, como se voce estivesse preenchendo a tabela no papel.</p>
          <div className="pulse-editor-grid">
            {pulses.map((pulse, index) => (
              <article className="pulse-editor" key={`pulse-editor-${index + 1}`}>
                <strong>Pulso {index + 1}</strong>
                {inputKeys.map((key) => {
                  const fallback = key === "PRE" || key === "CLR" ? 1 : 0;
                  return (
                    <label key={key}>
                      <span>{key}</span>
                      <select
                        value={pulse[key] ?? fallback}
                        onChange={(event) => updatePulse(index, key, Number(event.target.value) as Bit)}
                      >
                        <option value={0}>0</option>
                        <option value={1}>1</option>
                      </select>
                    </label>
                  );
                })}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="full-band">
        <div className="wave-header">
          <div>
            <p className="eyebrow">Diagrama calculado</p>
            <h2>Clock, entradas, Q e Q barrado</h2>
            <p>
              Linhas fortes marcam a borda ativa. Linhas tracejadas marcam bordas existentes no clock que sao ignoradas
              por este flip-flop.
            </p>
          </div>
          <SignalRow label="Q apos os pulsos" values={qValues} />
        </div>

        <WaveformViewer
          signals={signals}
          edge={edge}
          pulseCount={pulses.length}
          selectedPulse={selectedPulse}
          onPulseClick={setSelectedPulse}
          pulseActions={result.steps.map((step) => step.action)}
        />
      </section>

      <PulseInspector step={selectedStep} edge={edge} type={type} />
    </div>
  );
}
