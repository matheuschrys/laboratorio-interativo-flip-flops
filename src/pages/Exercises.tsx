import { exercises } from "../data/exercises";
import { ExerciseCard } from "../components/ExerciseCard";

export function Exercises() {
  return (
    <div className="content-stack">
      <section className="page-intro">
        <p className="eyebrow">Exercicios guiados</p>
        <h1>Pratique no estilo dos diagramas de tempo</h1>
        <p>
          Preencha Q apos cada pulso. Quando verificar, o sistema mostra o resultado esperado e libera a forma de onda
          de Q para comparacao.
        </p>
        <div className="key-strip" aria-label="Como praticar">
          <span className="key-chip key-green">Tente primeiro sem revelar Q</span>
          <span className="key-chip key-blue">Verifique pulso por pulso</span>
          <span className="key-chip key-amber">Use o passo a passo para corrigir o raciocinio</span>
        </div>
      </section>

      <section className="practice-guide">
        <article>
          <strong>1. Marque as bordas</strong>
          <p>Antes de calcular qualquer coisa, encontre os pulsos que realmente contam.</p>
        </article>
        <article>
          <strong>2. Preencha Q</strong>
          <p>Use a tabela do tipo escolhido e mantenha Q constante entre as bordas.</p>
        </article>
        <article>
          <strong>3. Compare a explicacao</strong>
          <p>Se errar, procure se o problema foi borda, entrada ou estado anterior.</p>
        </article>
      </section>

      <section className="exercise-list">
        {exercises.map((exercise) => (
          <ExerciseCard exercise={exercise} key={exercise.id} />
        ))}
      </section>
    </div>
  );
}
