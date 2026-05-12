import type { LogicValue } from "../types/flipflop";

type SignalRowProps = {
  label: string;
  values: LogicValue[];
};

export function SignalRow({ label, values }: SignalRowProps) {
  return (
    <div className="signal-row">
      <strong>{label}</strong>
      <div className="signal-pills" aria-label={`Valores do sinal ${label}`}>
        {values.map((value, index) => (
          <span className={`bit-pill ${value === "invalid" ? "invalid" : ""}`} key={`${label}-${index}`}>
            {value === "invalid" ? "X" : value}
          </span>
        ))}
      </div>
    </div>
  );
}
