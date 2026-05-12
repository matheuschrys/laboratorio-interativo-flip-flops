import type {
  Bit,
  CalculationConfig,
  FlipFlopStep,
  LogicValue,
  PulseInputs,
  WaveSignal,
} from "../types/flipflop";

export const inputKeysByType: Record<CalculationConfig["type"], Array<keyof PulseInputs>> = {
  RS: ["S", "R"],
  JK: ["J", "K"],
  T: ["T"],
  D: ["D"],
  JK_PRE_CLR: ["J", "K", "PRE", "CLR"],
  JK_MASTER_SLAVE: ["J", "K"],
};

export function getInputKeys(type: CalculationConfig["type"]) {
  return inputKeysByType[type];
}

export function generateClockValues(pulseCount: number): Bit[] {
  return Array.from({ length: pulseCount * 2 + 2 }, (_, index) => {
    const isFinalHold = index === pulseCount * 2 + 1;
    return index % 2 === 1 && !isFinalHold ? 1 : 0;
  });
}

export function expandPulseValues(values: LogicValue[], pulseCount: number): LogicValue[] {
  return Array.from({ length: pulseCount * 2 + 2 }, (_, index) => {
    const pulseIndex = Math.min(pulseCount - 1, Math.floor(index / 2));
    return values[pulseIndex] ?? 0;
  });
}

export function buildQTimeline(
  initialQ: Bit,
  steps: FlipFlopStep[],
  edge: CalculationConfig["edge"],
  source: "nextQ" | "masterQ" = "nextQ"
): LogicValue[] {
  const pulseCount = steps.length;
  const values: LogicValue[] = Array.from({ length: pulseCount * 2 + 2 }, () => initialQ);
  let current: LogicValue = initialQ;

  for (let timeIndex = 0; timeIndex < values.length; timeIndex += 1) {
    const matchingPulse = steps.find((step) => {
      const changeIndex =
        source === "masterQ"
          ? edge === "falling"
            ? (step.pulse - 1) * 2 + 1
            : Math.max(0, (step.pulse - 1) * 2)
          : edge === "rising"
            ? (step.pulse - 1) * 2 + 1
            : step.pulse * 2;
      return changeIndex === timeIndex;
    });

    if (matchingPulse) {
      current = matchingPulse[source] ?? matchingPulse.nextQ;
    }

    values[timeIndex] = current;
  }

  return values;
}

export function buildComplementTimeline(values: LogicValue[]): LogicValue[] {
  return values.map((value) => {
    if (value === "invalid") return "invalid";
    return value === 1 ? 0 : 1;
  });
}

export function buildSignalsForConfig(
  config: CalculationConfig,
  steps: FlipFlopStep[],
  options: { includeOutput?: boolean; includeMaster?: boolean } = {}
): WaveSignal[] {
  const pulseCount = config.pulses.length;
  const signals: WaveSignal[] = [
    { label: "CLK", values: generateClockValues(pulseCount), tone: "clock" },
  ];

  getInputKeys(config.type).forEach((key) => {
    const fallback = key === "PRE" || key === "CLR" ? 1 : 0;
    const values = config.pulses.map((pulse) => pulse[key] ?? fallback);
    signals.push({
      label: key,
      values: expandPulseValues(values, pulseCount),
      tone: key === "PRE" || key === "CLR" ? "warning" : "input",
    });
  });

  if (options.includeMaster && config.type === "JK_MASTER_SLAVE") {
    signals.push({
      label: "Mestre Q",
      values: buildQTimeline(config.initialState === "set" ? 1 : 0, steps, config.edge, "masterQ"),
      tone: "master",
    });
  }

  if (options.includeOutput) {
    const qValues = buildQTimeline(config.initialState === "set" ? 1 : 0, steps, config.edge);
    signals.push({ label: "Q", values: qValues, tone: "output" });
    signals.push({ label: "Q barrado", values: buildComplementTimeline(qValues), tone: "qbar" });
  }

  return signals;
}

export function createDefaultPulse(type: CalculationConfig["type"], index = 0): PulseInputs {
  const patterns: Record<CalculationConfig["type"], PulseInputs[]> = {
    RS: [
      { S: 0, R: 0 },
      { S: 1, R: 0 },
      { S: 0, R: 1 },
      { S: 0, R: 0 },
    ],
    JK: [
      { J: 1, K: 0 },
      { J: 0, K: 0 },
      { J: 1, K: 1 },
      { J: 0, K: 1 },
    ],
    T: [{ T: 1 }, { T: 0 }, { T: 1 }, { T: 1 }],
    D: [{ D: 1 }, { D: 0 }, { D: 1 }, { D: 1 }],
    JK_PRE_CLR: [
      { J: 0, K: 0, PRE: 1, CLR: 1 },
      { J: 1, K: 1, PRE: 1, CLR: 1 },
      { J: 0, K: 0, PRE: 0, CLR: 1 },
      { J: 0, K: 1, PRE: 1, CLR: 1 },
    ],
    JK_MASTER_SLAVE: [
      { J: 1, K: 0 },
      { J: 1, K: 1 },
      { J: 0, K: 0 },
      { J: 0, K: 1 },
    ],
  };

  return patterns[type][index % patterns[type].length];
}

export function createDefaultPulses(type: CalculationConfig["type"], amount = 5): PulseInputs[] {
  return Array.from({ length: amount }, (_, index) => ({ ...createDefaultPulse(type, index) }));
}
