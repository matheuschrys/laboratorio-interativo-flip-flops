import type { FlipFlopAction } from "../types/flipflop";

export const actionDescriptions: Record<FlipFlopAction, { label: string; text: string }> = {
  mantem: { label: "Mantem", text: "Q permanece igual ao estado anterior." },
  set: { label: "Set", text: "Q recebe 1." },
  reset: { label: "Reset", text: "Q recebe 0." },
  comuta: { label: "Comuta", text: "Q recebe o complemento do estado anterior." },
  "copia-d": { label: "Copia D", text: "Q recebe exatamente o valor da entrada D." },
  preset: { label: "Preset", text: "Q e forcado para 1, mesmo antes da regra normal do clock." },
  clear: { label: "Clear", text: "Q e forcado para 0, mesmo antes da regra normal do clock." },
  invalido: { label: "Invalido", text: "A combinacao nao deve ser usada porque a saida fica indefinida." },
};

export const methodSteps = [
  "Identifique o tipo de flip-flop.",
  "Veja se ele usa borda de subida ou borda de descida.",
  "Marque somente as bordas validas do clock.",
  "Anote o estado inicial de Q.",
  "Em cada borda valida, leia as entradas exatamente naquele instante.",
  "Use a tabela de estados do flip-flop.",
  "Atualize Q.",
  "Mantenha Q constante ate a proxima borda valida.",
  "Desenhe Q barrado como o complemento de Q.",
];

export const stateTables = {
  RS: [
    { inputs: "S=0, R=0", action: "mantem" as const, result: "Qf = Qa" },
    { inputs: "S=0, R=1", action: "reset" as const, result: "Qf = 0" },
    { inputs: "S=1, R=0", action: "set" as const, result: "Qf = 1" },
    { inputs: "S=1, R=1", action: "invalido" as const, result: "Nao permitido" },
  ],
  JK: [
    { inputs: "J=0, K=0", action: "mantem" as const, result: "Qf = Qa" },
    { inputs: "J=0, K=1", action: "reset" as const, result: "Qf = 0" },
    { inputs: "J=1, K=0", action: "set" as const, result: "Qf = 1" },
    { inputs: "J=1, K=1", action: "comuta" as const, result: "Qf = Q barrado anterior" },
  ],
  T: [
    { inputs: "T=0", action: "mantem" as const, result: "Qf = Qa" },
    { inputs: "T=1", action: "comuta" as const, result: "Qf = Q barrado anterior" },
  ],
  D: [
    { inputs: "D=0", action: "copia-d" as const, result: "Qf = 0" },
    { inputs: "D=1", action: "copia-d" as const, result: "Qf = 1" },
  ],
};
