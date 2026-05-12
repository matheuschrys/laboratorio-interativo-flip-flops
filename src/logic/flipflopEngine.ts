import type {
  Bit,
  CalculationConfig,
  FlipFlopAction,
  FlipFlopResult,
  FlipFlopStep,
  LogicValue,
  PulseInputs,
} from "../types/flipflop";

const bitLabel = (value: Bit) => (value === 1 ? "1" : "0");

const qBarOf = (q: LogicValue): LogicValue => {
  if (q === "invalid") return "invalid";
  return q === 1 ? 0 : 1;
};

type Resolution = {
  nextQ: LogicValue;
  action: FlipFlopAction;
};

function initialQFromState(initialState: CalculationConfig["initialState"]): Bit {
  return initialState === "set" ? 1 : 0;
}

function getBit(inputs: PulseInputs, key: keyof PulseInputs, fallback: Bit): Bit {
  return inputs[key] ?? fallback;
}

function describeEdge(edge: CalculationConfig["edge"]) {
  return edge === "rising" ? "subida" : "descida";
}

function formatLogicValue(value: LogicValue) {
  return value === "invalid" ? "indefinido" : bitLabel(value);
}

function formatInputs(inputs: PulseInputs) {
  return Object.entries(inputs)
    .map(([key, value]) => `${key}=${value}`)
    .join(", ");
}

function resolveRS(inputs: PulseInputs, previousQ: Bit): Resolution {
  const S = getBit(inputs, "S", 0);
  const R = getBit(inputs, "R", 0);

  if (S === 0 && R === 0) {
    return { nextQ: previousQ, action: "mantem" as const };
  }
  if (S === 0 && R === 1) {
    return { nextQ: 0 as Bit, action: "reset" as const };
  }
  if (S === 1 && R === 0) {
    return { nextQ: 1 as Bit, action: "set" as const };
  }
  return { nextQ: "invalid" as const, action: "invalido" as const };
}

function resolveJK(inputs: PulseInputs, previousQ: Bit): Resolution {
  const J = getBit(inputs, "J", 0);
  const K = getBit(inputs, "K", 0);

  if (J === 0 && K === 0) {
    return { nextQ: previousQ, action: "mantem" as const };
  }
  if (J === 0 && K === 1) {
    return { nextQ: 0 as Bit, action: "reset" as const };
  }
  if (J === 1 && K === 0) {
    return { nextQ: 1 as Bit, action: "set" as const };
  }
  return { nextQ: (previousQ === 1 ? 0 : 1) as Bit, action: "comuta" as const };
}

function resolveT(inputs: PulseInputs, previousQ: Bit): Resolution {
  const T = getBit(inputs, "T", 0);
  if (T === 0) {
    return { nextQ: previousQ, action: "mantem" as const };
  }
  return { nextQ: (previousQ === 1 ? 0 : 1) as Bit, action: "comuta" as const };
}

function resolveD(inputs: PulseInputs): Resolution {
  const D = getBit(inputs, "D", 0);
  return { nextQ: D, action: "copia-d" as const };
}

function resolveJKPresetClear(inputs: PulseInputs, previousQ: Bit): Resolution {
  const PRE = getBit(inputs, "PRE", 1);
  const CLR = getBit(inputs, "CLR", 1);

  if (PRE === 0 && CLR === 0) {
    return { nextQ: "invalid" as const, action: "invalido" as const };
  }
  if (PRE === 0 && CLR === 1) {
    return { nextQ: 1 as Bit, action: "preset" as const };
  }
  if (PRE === 1 && CLR === 0) {
    return { nextQ: 0 as Bit, action: "clear" as const };
  }
  return resolveJK(inputs, previousQ);
}

function describeRule(config: CalculationConfig, inputs: PulseInputs, previousQ: Bit, action: FlipFlopAction) {
  switch (config.type) {
    case "RS": {
      const S = getBit(inputs, "S", 0);
      const R = getBit(inputs, "R", 0);
      if (S === 0 && R === 0) return "No RS, S=0 e R=0 significa manter: Q conserva o estado anterior.";
      if (S === 0 && R === 1) return "No RS, S=0 e R=1 significa reset: Q recebe 0.";
      if (S === 1 && R === 0) return "No RS, S=1 e R=0 significa set: Q recebe 1.";
      return "No RS, S=1 e R=1 e uma combinacao proibida: a saida fica indefinida.";
    }
    case "JK":
    case "JK_MASTER_SLAVE":
    case "JK_PRE_CLR": {
      if (config.type === "JK_PRE_CLR") {
        const PRE = getBit(inputs, "PRE", 1);
        const CLR = getBit(inputs, "CLR", 1);
        if (PRE === 0 && CLR === 0) return "PRE=0 e CLR=0 estao ativos ao mesmo tempo. Essa situacao tem prioridade e e invalida.";
        if (PRE === 0 && CLR === 1) return "PRE=0 esta ativo em nivel baixo. Preset tem prioridade sobre J e K e forca Q para 1.";
        if (PRE === 1 && CLR === 0) return "CLR=0 esta ativo em nivel baixo. Clear tem prioridade sobre J e K e forca Q para 0.";
      }

      const J = getBit(inputs, "J", 0);
      const K = getBit(inputs, "K", 0);
      if (J === 0 && K === 0) return "No JK, J=0 e K=0 significa manter: Q conserva o estado anterior.";
      if (J === 0 && K === 1) return "No JK, J=0 e K=1 significa reset: Q recebe 0.";
      if (J === 1 && K === 0) return "No JK, J=1 e K=0 significa set: Q recebe 1.";
      return `No JK, J=1 e K=1 significa comutar: como Q era ${previousQ}, Q recebe o complemento.`;
    }
    case "T": {
      const T = getBit(inputs, "T", 0);
      if (T === 0) return "No T, T=0 significa manter: Q conserva o estado anterior.";
      return `No T, T=1 significa toggle: como Q era ${previousQ}, Q recebe o complemento.`;
    }
    case "D": {
      const D = getBit(inputs, "D", 0);
      return `No D, a entrada e copiada na borda ativa: D=${D}, entao Q recebe ${D}.`;
    }
    default:
      return `A acao calculada e ${action}.`;
  }
}

function buildExplanation(
  pulse: number,
  config: CalculationConfig,
  inputs: PulseInputs,
  previousQ: Bit,
  nextQ: LogicValue,
  action: FlipFlopAction,
  qBar: LogicValue,
  masterQ?: LogicValue,
  slaveQ?: LogicValue
) {
  const inputText = formatInputs(inputs);
  const edgeText = describeEdge(config.edge);
  const ignoredEdgeText = config.edge === "rising" ? "descida" : "subida";
  const ruleText = describeRule(config, inputs, previousQ, action);
  const resultText =
    nextQ === "invalid"
      ? "Resultado: Q e Q barrado ficam indefinidos neste pulso."
      : `Resultado: Q=${formatLogicValue(nextQ)} e Q barrado=${formatLogicValue(qBar)}, pois Q barrado e o complemento de Q.`;

  if (config.type === "JK_MASTER_SLAVE") {
    return `Pulso ${pulse}: o mestre le ${inputText} antes da borda de ${edgeText}; a borda de ${ignoredEdgeText} nao atualiza a saida final. Antes da atualizacao, Q=${previousQ}. ${ruleText} Mestre=${formatLogicValue(masterQ ?? previousQ)}. Na borda ativa, o escravo copia o mestre e entrega Q=${formatLogicValue(slaveQ ?? nextQ)}. ${resultText}`;
  }

  if (config.type === "JK_PRE_CLR" && (action === "preset" || action === "clear" || action === "invalido")) {
    return `Pulso ${pulse}: ${inputText}. Antes da decisao, Q=${previousQ}. ${ruleText} Como PRE e CLR sao ativos em nivel baixo, essa prioridade e aplicada antes da regra JK normal do pulso. ${resultText}`;
  }

  return `Pulso ${pulse}: somente a borda de ${edgeText} atualiza Q; a borda de ${ignoredEdgeText} e ignorada. Antes da borda, Q=${previousQ}. No instante da borda ativa, ${inputText}. ${ruleText} ${resultText}`;
}

function resolveByType(config: CalculationConfig, inputs: PulseInputs, previousQ: Bit): Resolution {
  switch (config.type) {
    case "RS":
      return resolveRS(inputs, previousQ);
    case "JK":
      return resolveJK(inputs, previousQ);
    case "T":
      return resolveT(inputs, previousQ);
    case "D":
      return resolveD(inputs);
    case "JK_PRE_CLR":
      return resolveJKPresetClear(inputs, previousQ);
    case "JK_MASTER_SLAVE":
      return resolveJK(inputs, previousQ);
    default:
      return { nextQ: previousQ, action: "mantem" as const };
  }
}

export function calculateFlipFlopOutput(config: CalculationConfig): FlipFlopResult {
  const initialQ = initialQFromState(config.initialState);
  let q: Bit = initialQ;
  let masterQ: LogicValue = initialQ;

  const steps: FlipFlopStep[] = config.pulses.map((pulseInputs, index) => {
    const pulse = index + 1;
    const previousQ = q;
    let resolved = resolveByType(config, pulseInputs, previousQ);
    let stepMasterQ: LogicValue | undefined;
    let stepSlaveQ: LogicValue | undefined;

    if (config.type === "JK_MASTER_SLAVE") {
      const captured = resolveJK(pulseInputs, previousQ);
      masterQ = captured.nextQ;
      stepMasterQ = masterQ;
      resolved = { nextQ: stepMasterQ, action: captured.action };
      stepSlaveQ = resolved.nextQ;
    }

    const qBar = qBarOf(resolved.nextQ);
    const explanation = buildExplanation(
      pulse,
      config,
      pulseInputs,
      previousQ,
      resolved.nextQ,
      resolved.action,
      qBar,
      stepMasterQ,
      stepSlaveQ
    );

    if (resolved.nextQ !== "invalid") {
      q = resolved.nextQ;
    }

    return {
      pulse,
      inputs: pulseInputs,
      previousQ,
      nextQ: resolved.nextQ,
      qBar,
      action: resolved.action,
      explanation,
      masterQ: stepMasterQ,
      slaveQ: stepSlaveQ ?? resolved.nextQ,
    };
  });

  return { initialQ, steps };
}
