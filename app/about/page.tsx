import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "О конференции — IT Лидер 2026",
  description: "Миссия и цели международной конференции IT Лидер 2026."
};

export default function AboutPage() {
  return (
    <section className="section py-12 md:py-16">
      <h1 className="text-3xl font-semibold text-white">Миссия и цели конференции</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <article className="card">
          <h2 className="text-xl font-semibold text-white">Миссия</h2>
          <p className="mt-3 text-slate-200">
            Создать международную платформу для IT-руководителей, где обсуждаются практические
            подходы к управлению технологиями, людьми и цифровыми продуктами.
          </p>
        </article>
        <article className="card">
          <h2 className="text-xl font-semibold text-white">Цели</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-200">
            <li>Обмениться опытом между лидерами из разных отраслей и стран.</li>
            <li>Показать рабочие кейсы по масштабированию инженерных команд.</li>
            <li>Сформировать видение развития архитектуры, data и AI-направлений.</li>
            <li>Укрепить профессиональное сообщество IT-руководителей Центральной Азии.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
