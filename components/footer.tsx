import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-700/70 py-8 text-sm text-slate-300">
      <div className="section flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {siteConfig.name}. Все права защищены.</p>
        <p>
          Контакты: {siteConfig.email} · {siteConfig.telegram}
        </p>
      </div>
    </footer>
  );
}
