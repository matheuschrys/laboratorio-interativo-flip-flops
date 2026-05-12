import { StateTable } from "../components/StateTable";

export function Tables() {
  return (
    <div className="content-stack">
      <section className="page-intro">
        <p className="eyebrow">Tabelas de estado</p>
        <h1>A regra que voce usa em cada borda ativa</h1>
        <p>
          Clique em uma linha para ver o significado. Em diagramas de tempo, a tabela so deve ser aplicada no instante
          da borda valida do clock.
        </p>
        <div className="key-strip" aria-label="Acoes principais das tabelas">
          <span className="key-chip key-neutral">Mantem: copia Qa</span>
          <span className="key-chip key-green">Set: Q vira 1</span>
          <span className="key-chip key-blue">Reset: Q vira 0</span>
          <span className="key-chip key-amber">Comuta: inverte Q</span>
          <span className="key-chip key-red">Invalido: marque X</span>
        </div>
      </section>

      <section className="table-principles">
        <article>
          <strong>Leitura por linha</strong>
          <p>Cada linha e uma decisao de borda, nao uma forma de onda inteira.</p>
        </article>
        <article>
          <strong>Qa significa antes</strong>
          <p>Use o Q que vinha do pulso anterior antes de escolher a saida nova.</p>
        </article>
        <article>
          <strong>Depois vem Q barrado</strong>
          <p>Resolva Q primeiro; o complemento fica automatico, exceto quando o estado e invalido.</p>
        </article>
      </section>

      <section className="table-grid">
        <StateTable name="RS" />
        <StateTable name="JK" />
        <StateTable name="T" />
        <StateTable name="D" />
      </section>
    </div>
  );
}
