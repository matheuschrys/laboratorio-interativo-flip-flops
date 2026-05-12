import { Quiz } from "../components/Quiz";
import { quizQuestions } from "../data/quiz";

export function QuizPage() {
  return (
    <div className="content-stack">
      <section className="page-intro">
        <p className="eyebrow">Revisao final</p>
        <h1>Quiz de Circuitos Sequenciais</h1>
        <p>
          Misture teoria e pratica antes de encarar a folha de exercicios. A revisao explica a alternativa correta.
        </p>
      </section>

      <Quiz questions={quizQuestions} />
    </div>
  );
}
