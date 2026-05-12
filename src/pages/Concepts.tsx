import {
  ArrowDown,
  ArrowUp,
  Brain,
  Database,
  HelpCircle,
  Lightbulb,
  MousePointer2,
  TimerReset,
  ToggleLeft,
  Zap,
} from "lucide-react";

const quickTips = [
  {
    title: "Foto, nao filme",
    text: "Em exercicios com borda, leia as entradas como uma foto tirada no instante do pulso. O que acontece antes ou depois da borda nao decide Q.",
  },
  {
    title: "Qa e memoria",
    text: "Quando a tabela fala Qa, ela esta dizendo estado anterior. Antes de resolver o pulso atual, olhe para o Q que ja vinha desenhado.",
  },
  {
    title: "Q barrado por ultimo",
    text: "Desenhe Q primeiro. Depois faca Q barrado como o complemento. Se Q=1, Q barrado=0; se Q=0, Q barrado=1.",
  },
  {
    title: "PRE/CLR mandam primeiro",
    text: "Se Preset ou Clear estiver ativo em nivel baixo, resolva isso antes da tabela JK. Eles sao atalhos que forcam Q.",
  },
];

export function Concepts() {
  return (
    <div className="content-stack">
      <section className="page-intro">
        <p className="eyebrow">Conceitos basicos</p>
        <h1>Da memoria de 1 bit ao diagrama de tempo</h1>
        <p>
          O objetivo aqui e formar o olhar: saber quando Q pode mudar, quais entradas importam naquele instante e
          por que Q barrado acompanha o complemento de Q.
        </p>
      </section>

      <section className="concept-grid">
        <article
          className="concept-card"
          data-tooltip="Use esta ideia quando a questao nao tem memoria: a saida e resposta direta das entradas."
        >
          <div className="icon-chip neutral">
            <Zap aria-hidden="true" size={22} />
          </div>
          <h2>Combinacional</h2>
          <p>
            As saidas dependem apenas das entradas atuais. Pense em uma calculadora simples: voce muda os numeros e a
            resposta aparece sem lembrar do resultado anterior.
          </p>
          <div className="logic-diagram">
            <span data-tooltip="Entradas atuais. Sem historico.">A, B</span>
            <strong>Logica</strong>
            <span>Y</span>
          </div>
        </article>

        <article
          className="concept-card"
          data-tooltip="Quando existe estado anterior, voce precisa acompanhar a historia do circuito."
        >
          <div className="icon-chip green">
            <Database aria-hidden="true" size={22} />
          </div>
          <h2>Sequencial</h2>
          <p>
            As saidas dependem das entradas atuais e de estados anteriores armazenados. E como um placar: o proximo
            numero depende do valor que ja estava ali.
          </p>
          <div className="logic-diagram memory">
            <span>Entrada</span>
            <strong data-tooltip="Memoria e o detalhe que muda tudo: o circuito guarda Q.">Memoria</strong>
            <span>Q atual</span>
          </div>
        </article>

        <article
          className="concept-card"
          data-tooltip="Latch e sensivel a nivel: enquanto habilitado, pode acompanhar mudancas."
        >
          <div className="icon-chip amber">
            <ToggleLeft aria-hidden="true" size={22} />
          </div>
          <h2>Latches</h2>
          <p>
            Armazenam 1 bit e sao assincronos. A analogia boa: uma porta aberta. Enquanto a habilitacao esta ativa, a
            informacao consegue passar e alterar a saida.
          </p>
          <div className="mini-table">
            <span data-tooltip="RS: S tenta setar, R tenta resetar.">Latch RS</span>
            <span>S/R controlam set e reset</span>
            <span data-tooltip="D simplifica a entrada: um unico dado e armazenado.">Latch D</span>
            <span>D e copiado quando habilitado</span>
          </div>
        </article>

        <article
          className="concept-card"
          data-tooltip="Flip-flop e sensivel a borda: ele decide em instantes discretos do clock."
        >
          <div className="icon-chip blue">
            <TimerReset aria-hidden="true" size={22} />
          </div>
          <h2>Flip-flops</h2>
          <p>
            Guardam uma informacao binaria. A saida principal e Q; Q barrado normalmente e o complemento. Pense nele
            como uma memoria que so aceita atualizar quando o clock autoriza.
          </p>
          <div className="q-pair">
            <span data-tooltip="Reset costuma comecar assim.">Q=0</span>
            <span>Q barrado=1</span>
            <span data-tooltip="Set costuma comecar assim.">Q=1</span>
            <span>Q barrado=0</span>
          </div>
        </article>
      </section>

      <section className="tip-grid" aria-label="Macetes para resolver diagramas">
        {quickTips.map((tip) => (
          <article className="tip-card" key={tip.title} data-tooltip="Passe pelos macetes antes dos exercicios.">
            <Lightbulb aria-hidden="true" size={20} />
            <h2>{tip.title}</h2>
            <p>{tip.text}</p>
          </article>
        ))}
      </section>

      <section className="full-band two-column">
        <div>
          <p className="eyebrow">Clock</p>
          <h2>Borda e o instante de decisao</h2>
          <p>
            O clock e uma sequencia de pulsos. Em flip-flops acionados por borda, Q so atualiza no instante correto:
            subida para borda positiva, descida para borda negativa.
          </p>
          <p className="callout-text">
            Macete: a borda manda, a entrada informa, Q obedece. Fora da borda ativa, Q fica quieto.
          </p>
          <div className="edge-list">
            <span data-tooltip="Borda positiva. Procure a subida do clock no desenho.">
              <ArrowUp aria-hidden="true" size={18} /> Borda de subida: 0 para 1
            </span>
            <span data-tooltip="Borda negativa. Procure a descida do clock no desenho.">
              <ArrowDown aria-hidden="true" size={18} /> Borda de descida: 1 para 0
            </span>
          </div>
        </div>
        <div className="clock-sketch" aria-label="Exemplo de clock com bordas">
          <svg viewBox="0 0 420 160" role="img">
            <polyline points="10,120 70,120 70,40 135,40 135,120 210,120 210,40 275,40 275,120 355,120 355,40 410,40" />
            <line className="rise" x1="70" y1="130" x2="70" y2="24" />
            <line className="fall" x1="135" y1="130" x2="135" y2="24" />
            <text x="70" y="148" textAnchor="middle">subida</text>
            <text x="135" y="148" textAnchor="middle">descida</text>
          </svg>
        </div>
      </section>

      <section className="concept-grid">
        <article className="concept-card" data-tooltip="Antes do primeiro pulso, este e o valor que voce deve desenhar.">
          <h2>Estado inicial</h2>
          <p>
            Reset significa comecar com Q=0 e Q barrado=1. Set significa comecar com Q=1 e Q barrado=0. Esse primeiro
            valor e a linha de partida do diagrama.
          </p>
          <div className="state-capsules">
            <span>Reset: Q=0</span>
            <span>Set: Q=1</span>
          </div>
        </article>

        <article className="concept-card" data-tooltip="A bolinha no pino normalmente indica ativo em 0.">
          <h2>Preset e Clear</h2>
          <p>
            Preset forca Q=1. Clear forca Q=0. Com bolinha no simbolo, normalmente sao ativos em nivel baixo. Leia como
            um botao de emergencia: se ele esta ativo, ele manda antes da tabela normal.
          </p>
          <div className="mini-table">
            <span data-tooltip="Preset ativo: forca Set.">PRE=0, CLR=1</span>
            <span>Q=1</span>
            <span data-tooltip="Clear ativo: forca Reset.">PRE=1, CLR=0</span>
            <span>Q=0</span>
            <span data-tooltip="Dois comandos opostos ao mesmo tempo.">PRE=0, CLR=0</span>
            <span>invalido</span>
          </div>
        </article>

        <article className="concept-card wide" data-tooltip="A separacao mestre-escravo evita varias trocas dentro do mesmo pulso.">
          <h2>JK Mestre-Escravo</h2>
          <p>
            O mestre le as entradas em uma fase do clock; o escravo atualiza a saida em outra. Assim, J=1 e K=1 nao
            gera varias mudancas dentro do mesmo pulso.
          </p>
          <div className="master-slave-diagram">
            <span>Mestre le J/K</span>
            <strong>atraso didatico</strong>
            <span>Escravo atualiza Q</span>
          </div>
        </article>
      </section>

      <section className="full-band">
        <div className="section-heading compact">
          <p className="eyebrow">Checklist mental</p>
          <h2>Antes de responder Q, pergunte isto</h2>
        </div>
        <div className="hint-board">
          <article data-tooltip="Se voce errar a borda, todo o resto fica deslocado.">
            <MousePointer2 aria-hidden="true" size={20} />
            <strong>1. Qual borda vale?</strong>
            <p>Subida ou descida. Marque so as linhas que contam.</p>
          </article>
          <article data-tooltip="Qa sempre e o Q que veio do pulso anterior.">
            <Brain aria-hidden="true" size={20} />
            <strong>2. Qual era Q antes?</strong>
            <p>Use o estado inicial no primeiro pulso e o resultado anterior nos demais.</p>
          </article>
          <article data-tooltip="RS, JK, T e D usam regras diferentes.">
            <HelpCircle aria-hidden="true" size={20} />
            <strong>3. O que a tabela manda?</strong>
            <p>Mantem, set, reset, comuta, copia D ou invalido.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
