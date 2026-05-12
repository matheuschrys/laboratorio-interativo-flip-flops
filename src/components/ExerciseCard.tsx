import { useMemo, useState } from "react";
import { CheckCircle2, Eye, RotateCcw, XCircle } from "lucide-react";
import { buildSignalsForConfig } from "../logic/waveformUtils";
import type { Exercise, LogicValue } from "../types/flipflop";
import { WaveformViewer } from "./WaveformViewer";
import { StepExplanation } from "./StepExplanation";

type ExerciseCardProps = {
  exercise: Exercise;
};

function normalizeAnswer(value: string): LogicValue | "" {
  if (value === "0") return 0;
  if (value === "1") return 1;
  if (value === "invalid") return "invalid";
  return "";
}

function displayOutput(value: LogicValue) {
  return value === "invalid" ? "X" : value;
}

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  const [answers, setAnswers] = useState<string[]>(() => exercise.pulses.map(() => ""));
  const [checked, setChecked] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [selectedPulse, setSelectedPulse] = useState<number | undefined>(1);

  const config = useMemo(
    () => ({
      type: exercise.flipFlopType,
      edge: exercise.edge,
      initialState: exercise.initialState,
      pulses: exercise.pulses,
    }),
    [exercise]
  );

  const steps = exercise.expectedOutput.steps;
  const revealOutput = checked || showSteps;
  const signals = buildSignalsForConfig(config, steps, {
    includeOutput: revealOutput,
    includeMaster: revealOutput && exercise.flipFlopType === "JK_MASTER_SLAVE",
  });

  const results = answers.map((answer, index) => {
    const expected = steps[index].nextQ;
    return normalizeAnswer(answer) === expected;
  });
  const allCorrect = results.every(Boolean) && answers.every(Boolean);

  function reset() {
    setAnswers(exercise.pulses.map(() => ""));
    setChecked(false);
    setShowSteps(false);
  }

  return (
    <article className="exercise-card">
      <div className="exercise-header">
        <div>
          <p className="eyebrow">{exercise.difficulty}</p>
          <h2>{exercise.title}</h2>
          <p>{exercise.description}</p>
        </div>
        <div className="meta-stack">
          <span>{exercise.flipFlopType}</span>
          <span>{exercise.edge === "rising" ? "borda positiva" : "borda negativa"}</span>
          <span>inicial {exercise.initialState === "reset" ? "Reset" : "Set"}</span>
        </div>
      </div>

      <div className="exercise-strategy">
        <strong>Roteiro de leitura</strong>
        <p>
          {exercise.explanation} Comece em Q={exercise.expectedOutput.initialQ}; portanto Q barrado=
          {exercise.expectedOutput.initialQ === 1 ? 0 : 1}. Em cada pulso, leia as entradas somente na borda{" "}
          {exercise.edge === "rising" ? "de subida" : "de descida"}.
        </p>
      </div>

      <WaveformViewer
        signals={signals}
        edge={exercise.edge}
        pulseCount={exercise.pulses.length}
        selectedPulse={selectedPulse}
        onPulseClick={setSelectedPulse}
        pulseActions={revealOutput ? steps.map((step) => step.action) : undefined}
        title={`Diagrama do exercicio ${exercise.title}`}
      />

      <div className="answer-grid">
        {steps.map((step, index) => (
          <label className={`answer-cell ${checked ? (results[index] ? "ok" : "wrong") : ""}`} key={step.pulse}>
            <span>Pulso {step.pulse}</span>
            <select
              value={answers[index]}
              onChange={(event) => {
                const next = [...answers];
                next[index] = event.target.value;
                setAnswers(next);
                setChecked(false);
              }}
              aria-label={`Resposta de Q apos o pulso ${step.pulse}`}
            >
              <option value="">Q?</option>
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="invalid">X</option>
            </select>
            {checked ? <small>Esperado: {displayOutput(step.nextQ)}</small> : null}
          </label>
        ))}
      </div>

      <div className="button-row">
        <button className="primary-button" type="button" onClick={() => setChecked(true)}>
          <CheckCircle2 aria-hidden="true" size={18} />
          Verificar
        </button>
        <button className="secondary-button" type="button" onClick={() => setShowSteps((value) => !value)}>
          <Eye aria-hidden="true" size={18} />
          {showSteps ? "Ocultar passo a passo" : "Mostrar passo a passo"}
        </button>
        <button className="ghost-button" type="button" onClick={reset}>
          <RotateCcw aria-hidden="true" size={18} />
          Limpar
        </button>
      </div>

      {checked ? (
        <div className={`feedback ${allCorrect ? "success" : "error"}`} role="status">
          {allCorrect ? <CheckCircle2 aria-hidden="true" size={20} /> : <XCircle aria-hidden="true" size={20} />}
          <span>{allCorrect ? "Perfeito. Sua sequencia de Q esta correta." : "Ainda ha pulsos para revisar. Compare a tabela com as bordas ativas."}</span>
        </div>
      ) : null}

      {showSteps ? <StepExplanation steps={steps} selectedPulse={selectedPulse} title="Explicacao do exercicio" /> : null}
    </article>
  );
}
