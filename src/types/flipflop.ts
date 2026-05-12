export type Bit = 0 | 1;

export type LogicValue = Bit | "invalid";

export type FlipFlopType =
  | "RS"
  | "JK"
  | "T"
  | "D"
  | "JK_PRE_CLR"
  | "JK_MASTER_SLAVE";

export type EdgeType = "rising" | "falling";

export type InitialState = "set" | "reset";

export type FlipFlopAction =
  | "mantem"
  | "set"
  | "reset"
  | "comuta"
  | "copia-d"
  | "preset"
  | "clear"
  | "invalido";

export type Difficulty = "facil" | "medio" | "dificil";

export type PulseInputs = {
  S?: Bit;
  R?: Bit;
  J?: Bit;
  K?: Bit;
  T?: Bit;
  D?: Bit;
  PRE?: Bit;
  CLR?: Bit;
};

export type CalculationConfig = {
  type: FlipFlopType;
  edge: EdgeType;
  initialState: InitialState;
  pulses: PulseInputs[];
};

export type FlipFlopStep = {
  pulse: number;
  inputs: PulseInputs;
  previousQ: Bit;
  nextQ: LogicValue;
  qBar: LogicValue;
  action: FlipFlopAction;
  explanation: string;
  masterQ?: LogicValue;
  slaveQ?: LogicValue;
};

export type FlipFlopResult = {
  initialQ: Bit;
  steps: FlipFlopStep[];
};

export type Exercise = {
  id: string;
  title: string;
  description: string;
  flipFlopType: FlipFlopType;
  edge: EdgeType;
  initialState: InitialState;
  pulses: PulseInputs[];
  expectedOutput: FlipFlopResult;
  difficulty: Difficulty;
  explanation: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type WaveSignal = {
  label: string;
  values: LogicValue[];
  tone?: "clock" | "input" | "output" | "qbar" | "master" | "warning";
};
