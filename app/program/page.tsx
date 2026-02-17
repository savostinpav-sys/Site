import type { Metadata } from "next";
import { program } from "@/data/program";

export const metadata: Metadata = {
  title: "Программа — IT Лидер 2026",
  description: "Детальная программа международной конференции IT Лидер 2026."
};

export default function ProgramPage() {
  return (
    <section className="section py-12 md:py-16">
      <h1 className="text-3xl font-semibold text-white">Детальная программа</h1>
      <div className="mt-8 space-y-6">
        {program.map((day) => (
          <article key={day.day} className="card">
            <h2 className="text-2xl font-semibold text-white">{day.day}</h2>
            <p className="mt-2 text-accent">{day.focus}</p>
            <div className="mt-5 space-y-3">
              {day.sessions.map((session) => (
                <div key={`${day.day}-${session.time}`} className="rounded-xl bg-slate-900/40 p-4">
                  <p className="text-sm font-medium text-white">
                    {session.time} · {session.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">{session.speaker}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
