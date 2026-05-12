import type { FlipFlopType } from "../types/flipflop";

type FlipFlopSelectorProps = {
  value: FlipFlopType;
  onChange: (type: FlipFlopType) => void;
};

const options: Array<{ value: FlipFlopType; label: string }> = [
  { value: "RS", label: "RS" },
  { value: "JK", label: "JK" },
  { value: "T", label: "T" },
  { value: "D", label: "D" },
  { value: "JK_PRE_CLR", label: "JK com Preset/Clear" },
  { value: "JK_MASTER_SLAVE", label: "JK Mestre-Escravo" },
];

export function FlipFlopSelector({ value, onChange }: FlipFlopSelectorProps) {
  return (
    <label className="field">
      <span>Tipo de flip-flop</span>
      <select value={value} onChange={(event) => onChange(event.target.value as FlipFlopType)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
