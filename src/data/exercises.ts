import { calculateFlipFlopOutput } from "../logic/flipflopEngine";
import type { Exercise } from "../types/flipflop";

const baseExercises: Array<Omit<Exercise, "expectedOutput">> = [
  {
    id: "rs-borda-positiva-reset",
    title: "RS em borda positiva",
    description:
      "Marque Q apos cada pulso olhando S e R somente na borda de subida. O estado inicial e Reset.",
    flipFlopType: "RS",
    edge: "rising",
    initialState: "reset",
    pulses: [
      { S: 0, R: 0 },
      { S: 0, R: 1 },
      { S: 1, R: 0 },
      { S: 0, R: 1 },
      { S: 1, R: 0 },
      { S: 1, R: 0 },
    ],
    difficulty: "facil",
    explanation: "Este exercicio treina manter, resetar e setar no RS sincronizado pelo clock.",
  },
  {
    id: "d-borda-positiva-reset",
    title: "D copiando a entrada",
    description:
      "No flip-flop D, Q copia D apenas na borda de subida. Fora desse instante, Q permanece constante.",
    flipFlopType: "D",
    edge: "rising",
    initialState: "reset",
    pulses: [{ D: 1 }, { D: 0 }, { D: 0 }, { D: 1 }, { D: 0 }],
    difficulty: "facil",
    explanation: "A ideia central e perceber que nao ha memoria extra na decisao: D vira Q na borda.",
  },
  {
    id: "jk-borda-negativa-reset",
    title: "JK em borda negativa",
    description:
      "Determine Q apos cada pulso. A borda valida e a descida do clock, entao as subidas devem ser ignoradas.",
    flipFlopType: "JK",
    edge: "falling",
    initialState: "reset",
    pulses: [
      { J: 1, K: 1 },
      { J: 0, K: 0 },
      { J: 1, K: 0 },
      { J: 0, K: 1 },
      { J: 1, K: 1 },
    ],
    difficulty: "medio",
    explanation: "Este e o padrao classico: comuta, mantem, set, reset e comuta.",
  },
  {
    id: "jk-borda-positiva-reset",
    title: "JK em borda positiva",
    description:
      "Resolva o diagrama observando J e K nas bordas de subida. Indique se Q muda ou permanece.",
    flipFlopType: "JK",
    edge: "rising",
    initialState: "reset",
    pulses: [
      { J: 1, K: 0 },
      { J: 0, K: 1 },
      { J: 1, K: 1 },
      { J: 0, K: 0 },
      { J: 1, K: 1 },
      { J: 0, K: 1 },
    ],
    difficulty: "medio",
    explanation: "Mistura set, reset, comutacao e manutencao para fixar a tabela JK.",
  },
  {
    id: "t-borda-negativa-reset",
    title: "T em borda negativa",
    description:
      "O flip-flop T comuta quando T=1. Quando T=0, mantem o estado anterior.",
    flipFlopType: "T",
    edge: "falling",
    initialState: "reset",
    pulses: [{ T: 1 }, { T: 0 }, { T: 1 }, { T: 1 }, { T: 0 }, { T: 1 }, { T: 0 }, { T: 1 }],
    difficulty: "medio",
    explanation: "Esse exercicio lembra o uso do T em contadores: cada T=1 inverte Q.",
  },
  {
    id: "jk-preset-clear-reset",
    title: "JK com Preset e Clear",
    description:
      "PRE e CLR sao ativos em nivel baixo. Quando uma dessas entradas esta ativa, ela tem prioridade didatica sobre o clock.",
    flipFlopType: "JK_PRE_CLR",
    edge: "rising",
    initialState: "reset",
    pulses: [
      { J: 0, K: 0, PRE: 0, CLR: 1 },
      { J: 1, K: 1, PRE: 1, CLR: 1 },
      { J: 1, K: 0, PRE: 1, CLR: 1 },
      { J: 0, K: 0, PRE: 1, CLR: 0 },
      { J: 0, K: 0, PRE: 1, CLR: 1 },
      { J: 1, K: 1, PRE: 1, CLR: 1 },
      { J: 1, K: 1, PRE: 0, CLR: 0 },
    ],
    difficulty: "dificil",
    explanation: "Inclui preset, clear, operacao JK normal e a situacao invalida PRE=0 com CLR=0.",
  },
  {
    id: "jk-mestre-escravo",
    title: "JK Mestre-Escravo",
    description:
      "Acompanhe a leitura do mestre e a atualizacao do escravo. A saida final muda uma vez por pulso.",
    flipFlopType: "JK_MASTER_SLAVE",
    edge: "falling",
    initialState: "reset",
    pulses: [
      { J: 1, K: 0 },
      { J: 1, K: 1 },
      { J: 0, K: 0 },
      { J: 0, K: 1 },
      { J: 1, K: 1 },
      { J: 1, K: 0 },
    ],
    difficulty: "dificil",
    explanation:
      "O foco e entender que o mestre captura primeiro e o escravo entrega a saida final depois, evitando multiplas comutacoes no mesmo pulso.",
  },
];

export const exercises: Exercise[] = baseExercises.map((exercise) => ({
  ...exercise,
  expectedOutput: calculateFlipFlopOutput({
    type: exercise.flipFlopType,
    edge: exercise.edge,
    initialState: exercise.initialState,
    pulses: exercise.pulses,
  }),
}));
