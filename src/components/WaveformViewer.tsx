import { actionDescriptions } from "../data/lessons";
import type { EdgeType, FlipFlopAction, LogicValue, WaveSignal } from "../types/flipflop";

type WaveformViewerProps = {
  signals: WaveSignal[];
  edge?: EdgeType;
  pulseCount?: number;
  selectedPulse?: number;
  onPulseClick?: (pulse: number) => void;
  pulseActions?: FlipFlopAction[];
  title?: string;
};

const toneClass = {
  clock: "wave-clock",
  input: "wave-input",
  output: "wave-output",
  qbar: "wave-qbar",
  master: "wave-master",
  warning: "wave-warning",
};

const actionLabels: Record<FlipFlopAction, string> = {
  mantem: "Mantem",
  set: "Set",
  reset: "Reset",
  comuta: "Comuta",
  "copia-d": "Copia D",
  preset: "Preset",
  clear: "Clear",
  invalido: "Invalido",
};

const actionLegend: FlipFlopAction[] = ["set", "reset", "mantem", "comuta", "invalido"];

function valueToY(value: LogicValue, highY: number, lowY: number) {
  if (value === 1) return highY;
  if (value === 0) return lowY;
  return (highY + lowY) / 2;
}

function buildPath(values: LogicValue[], xFor: (index: number) => number, highY: number, lowY: number) {
  if (values.length === 0) return "";

  let path = `M ${xFor(0)} ${valueToY(values[0], highY, lowY)}`;
  for (let index = 1; index < values.length; index += 1) {
    const previousY = valueToY(values[index - 1], highY, lowY);
    const currentY = valueToY(values[index], highY, lowY);
    path += ` L ${xFor(index)} ${previousY} L ${xFor(index)} ${currentY}`;
  }
  return path;
}

export function WaveformViewer({
  signals,
  edge = "rising",
  pulseCount,
  selectedPulse,
  onPulseClick,
  pulseActions,
  title = "Diagrama de tempo",
}: WaveformViewerProps) {
  const maxPoints = Math.max(...signals.map((signal) => signal.values.length), 2);
  const pulses = pulseCount ?? Math.max(1, Math.floor((maxPoints - 2) / 2));
  const unit = 46;
  const labelWidth = 112;
  const top = 34;
  const rowHeight = 62;
  const actionRowHeight = pulseActions ? 38 : 0;
  const width = labelWidth + (maxPoints - 1) * unit + 34;
  const height = top + signals.length * rowHeight + 58 + actionRowHeight;
  const xFor = (index: number) => labelWidth + index * unit;
  const gridBottom = top + signals.length * rowHeight + 14;
  const actionY = gridBottom + 18;
  const edgeLegendY = height - 16;

  return (
    <div className="waveform-card" aria-label={title}>
      <div className="waveform-scroll">
        <svg className="waveform-svg" role="img" aria-label={title} viewBox={`0 0 ${width} ${height}`}>
          <defs>
            <pattern id="wave-grid" width={unit} height={rowHeight} patternUnits="userSpaceOnUse">
              <path d={`M ${unit} 0 L 0 0 0 ${rowHeight}`} className="wave-grid-line" />
            </pattern>
          </defs>

          <rect x={labelWidth} y={top - 18} width={width - labelWidth - 20} height={height - top - 20} fill="url(#wave-grid)" />

          {Array.from({ length: pulses }, (_, index) => {
            const pulse = index + 1;
            const startX = xFor(index * 2);
            const endX = xFor(index * 2 + 2);
            const activeIndex = edge === "rising" ? index * 2 + 1 : index * 2 + 2;
            const ignoredIndex = edge === "rising" ? index * 2 + 2 : index * 2 + 1;
            const isSelected = selectedPulse === pulse;

            return (
              <g key={`pulse-${pulse}`}>
                <rect
                  className={`pulse-hit ${isSelected ? "selected" : ""}`}
                  x={startX}
                  y={top - 18}
                  width={endX - startX}
                  height={height - top - 24}
                  onClick={() => onPulseClick?.(pulse)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onPulseClick?.(pulse);
                    }
                  }}
                  role={onPulseClick ? "button" : undefined}
                  tabIndex={onPulseClick ? 0 : undefined}
                  aria-label={`Selecionar pulso ${pulse}`}
                >
                  <title>{`Pulso ${pulse}`}</title>
                </rect>
                <line className="ignored-edge" x1={xFor(ignoredIndex)} y1={top - 18} x2={xFor(ignoredIndex)} y2={gridBottom} />
                <line className="active-edge" x1={xFor(activeIndex)} y1={top - 18} x2={xFor(activeIndex)} y2={gridBottom} />
                <circle className="active-edge-dot" cx={xFor(activeIndex)} cy={top - 18} r={5} />
                <path className="active-edge-arrow" d={`M ${xFor(activeIndex) - 5} ${gridBottom + 4} L ${xFor(activeIndex) + 5} ${gridBottom + 4} L ${xFor(activeIndex)} ${gridBottom - 6} Z`} />
                <text className="pulse-number" x={(startX + endX) / 2} y={top - 23} textAnchor="middle">
                  {pulse}
                </text>
              </g>
            );
          })}

          {signals.map((signal, rowIndex) => {
            const baseY = top + rowIndex * rowHeight + 26;
            const highY = baseY - 18;
            const lowY = baseY + 18;
            const tone = signal.tone ?? "input";
            const lastValue = signal.values[signal.values.length - 1] ?? 0;
            const values =
              signal.values.length === maxPoints
                ? signal.values
                : [...signal.values, ...Array(maxPoints - signal.values.length).fill(lastValue)];

            return (
              <g key={signal.label}>
                <text className="signal-label" x={20} y={baseY + 5}>
                  {signal.label}
                </text>
                <text className="level-label" x={labelWidth - 25} y={highY + 4}>
                  1
                </text>
                <text className="level-label" x={labelWidth - 25} y={lowY + 4}>
                  0
                </text>
                <line className="row-axis" x1={labelWidth - 8} y1={lowY} x2={width - 22} y2={lowY} />
                <path className={`wave-path ${toneClass[tone]}`} d={buildPath(values, xFor, highY, lowY)} />
                {values.map((value, index) =>
                  value === "invalid" ? (
                    <text className="invalid-mark" key={`${signal.label}-invalid-${index}`} x={xFor(index)} y={baseY + 5} textAnchor="middle">
                      X
                    </text>
                  ) : null
                )}
              </g>
            );
          })}

          {pulseActions ? (
            <g className="pulse-actions" aria-label="Acoes calculadas por pulso">
              <text className="signal-label" x={20} y={actionY + 14}>
                Acao
              </text>
              {Array.from({ length: pulses }, (_, index) => {
                const pulse = index + 1;
                const action = pulseActions[index];
                if (!action) return null;
                const centerX = (xFor(index * 2) + xFor(index * 2 + 2)) / 2;
                return (
                  <g key={`pulse-action-${pulse}`}>
                    <rect
                      className={`pulse-action-box action-tone-${action}`}
                      x={centerX - 38}
                      y={actionY - 8}
                      width={76}
                      height={26}
                      rx={6}
                    />
                    <text className="pulse-action-text" x={centerX} y={actionY + 9} textAnchor="middle">
                      {actionLabels[action]}
                    </text>
                  </g>
                );
              })}
            </g>
          ) : null}

          <g className="legend">
            <line className="active-edge" x1={labelWidth} y1={edgeLegendY} x2={labelWidth + 22} y2={edgeLegendY} />
            <text x={labelWidth + 30} y={edgeLegendY + 4}>
              borda ativa
            </text>
            <line className="ignored-edge" x1={labelWidth + 150} y1={edgeLegendY} x2={labelWidth + 172} y2={edgeLegendY} />
            <text x={labelWidth + 180} y={edgeLegendY + 4}>
              borda ignorada
            </text>
          </g>
        </svg>
      </div>
      <div className="waveform-action-legend" aria-label="Legenda das acoes de estado">
        {actionLegend.map((action) => (
          <span className={`legend-action-pill action-${action}`} key={action}>
            <strong>{actionDescriptions[action].label}</strong>
            {actionDescriptions[action].text}
          </span>
        ))}
      </div>
    </div>
  );
}
