import { useMemo, useState } from "react";
import { actionDescriptions, stateTables } from "../data/lessons";
import type { FlipFlopAction } from "../types/flipflop";

type TableName = keyof typeof stateTables;

type StateTableProps = {
  name: TableName;
};

const examples: Record<TableName, Partial<Record<FlipFlopAction, string>>> = {
  RS: {
    mantem: "Se Q era 1 e S=0, R=0, entao Q continua 1.",
    reset: "Se Q era 1 e S=0, R=1, entao Q vira 0.",
    set: "Se Q era 0 e S=1, R=0, entao Q vira 1.",
    invalido: "Se S=1 e R=1, a combinacao tenta setar e resetar ao mesmo tempo.",
  },
  JK: {
    mantem: "Se Q era 0 e J=0, K=0, entao Q continua 0.",
    reset: "Se Q era 1 e J=0, K=1, entao Q vira 0.",
    set: "Se Q era 0 e J=1, K=0, entao Q vira 1.",
    comuta: "Se Q era 0 e J=1, K=1, entao Q comuta e vira 1.",
  },
  T: {
    mantem: "Se Q era 1 e T=0, entao Q continua 1.",
    comuta: "Se Q era 1 e T=1, entao Q comuta e vira 0.",
  },
  D: {
    "copia-d": "Se D=1 na borda ativa, Q vira 1. Se D=0, Q vira 0.",
  },
};

export function StateTable({ name }: StateTableProps) {
  const rows = stateTables[name];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedRow = rows[selectedIndex];
  const selectedAction = actionDescriptions[selectedRow.action];
  const example = useMemo(
    () => examples[name][selectedRow.action] ?? "Use a linha escolhida exatamente no instante da borda ativa.",
    [name, selectedRow.action]
  );

  return (
    <article className="state-table-card">
      <div className="section-heading compact">
        <p className="eyebrow">Tabela de estados</p>
        <h2>Flip-flop {name}</h2>
      </div>

      <div className="table-wrap">
        <table className="state-table">
          <thead>
            <tr>
              <th>Entradas na borda</th>
              <th>Acao</th>
              <th>Resultado</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                className={selectedIndex === index ? "selected" : ""}
                key={`${name}-${row.inputs}`}
                onClick={() => setSelectedIndex(index)}
              >
                <td>{row.inputs}</td>
                <td>
                  <span className={`action-badge action-${row.action}`}>{actionDescriptions[row.action].label}</span>
                </td>
                <td>{row.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={`table-example action-border-${selectedRow.action}`}>
        <strong>{selectedAction.label}</strong>
        <p>{selectedAction.text}</p>
        <p>{example}</p>
      </div>
    </article>
  );
}
