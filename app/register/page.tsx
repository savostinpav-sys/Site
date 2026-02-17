import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Регистрация — IT Лидер 2026",
  description: "Форма регистрации на международную конференцию IT Лидер 2026."
};

export default function RegisterPage() {
  return (
    <section className="section py-12 md:py-16">
      <div className="mx-auto max-w-2xl card">
        <h1 className="text-3xl font-semibold text-white">Регистрация участника</h1>
        <p className="mt-3 text-slate-200">
          Заполните форму, и команда конференции свяжется с вами для подтверждения участия.
        </p>
        <form className="mt-8 space-y-4">
          <label className="block text-sm text-slate-200">
            Имя
            <input
              type="text"
              name="name"
              required
              className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900/50 px-4 py-2 text-white outline-none transition focus:border-accent"
            />
          </label>
          <label className="block text-sm text-slate-200">
            Компания
            <input
              type="text"
              name="company"
              required
              className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900/50 px-4 py-2 text-white outline-none transition focus:border-accent"
            />
          </label>
          <label className="block text-sm text-slate-200">
            Должность
            <input
              type="text"
              name="position"
              required
              className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900/50 px-4 py-2 text-white outline-none transition focus:border-accent"
            />
          </label>
          <label className="block text-sm text-slate-200">
            Email
            <input
              type="email"
              name="email"
              required
              className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900/50 px-4 py-2 text-white outline-none transition focus:border-accent"
            />
          </label>
          <button
            type="submit"
            className="mt-2 w-full rounded-lg bg-accent px-4 py-3 font-medium text-slate-950 transition hover:opacity-90"
          >
            Отправить заявку
          </button>
        </form>
      </div>
    </section>
  );
}
