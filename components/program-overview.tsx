import { program } from "@/data/program";

export function ProgramOverview() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {program.map((day) => (
        <section key={day.day} className="card">
          <h3 className="text-xl font-semibold text-white">{day.day}</h3>
          <p className="mt-2 text-sm text-accent">{day.focus}</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            {day.sessions.map((session) => (
              <li key={`${day.day}-${session.time}`} className="rounded-lg bg-slate-900/40 p-3">
                <p className="font-medium text-white">{session.time} · {session.title}</p>
                <p className="mt-1 text-slate-300">{session.speaker}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
