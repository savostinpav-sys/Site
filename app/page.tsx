import Link from "next/link";
import { ProgramOverview } from "@/components/program-overview";
import { SpeakerCard } from "@/components/speaker-card";
import { siteConfig } from "@/data/site";
import { speakers } from "@/data/speakers";

const partners = ["TechCore", "CloudBridge", "DataSphere", "DevStream", "NetVision"];

export default function HomePage() {
  return (
    <div className="fade-in">
      <section className="section py-16 md:py-24">
        <div className="card border-accent/60 bg-gradient-to-br from-graphite to-slate-900">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">itleadconf.ru</p>
          <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight text-white md:text-5xl">
            IT Лидер 2026 — Международная конференция IT руководителей
          </h1>
          <p className="mt-4 text-lg text-slate-200">
            Стратегия. Управление. Архитектура. Лидерство.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-300">
            <p>{siteConfig.date}</p>
            <p>·</p>
            <p>{siteConfig.location}</p>
          </div>
          <Link
            href="/register"
            className="mt-8 inline-block rounded-lg bg-accent px-6 py-3 font-medium text-slate-950 transition hover:opacity-90"
          >
            Принять участие
          </Link>
        </div>
      </section>

      <section className="section py-8">
        <div className="card">
          <h2 className="text-2xl font-semibold text-white">О конференции</h2>
          <p className="mt-4 max-w-4xl text-slate-200">
            IT Лидер — это международная площадка для обмена опытом между IT-директорами,
            руководителями разработки и техническими лидерами. Мы обсуждаем стратегию,
            масштабирование команд, управление продуктами и архитектуру высоконагруженных систем.
          </p>
        </div>
      </section>

      <section className="section py-8">
        <div className="card">
          <h2 className="text-2xl font-semibold text-white">
            Прошедшая конференция: IT Лидер 2025 — Астана, Казахстан
          </h2>
          <p className="mt-4 text-slate-200">
            В 2025 году конференция прошла в Астане и собрала более 600 участников из 12 стран.
            Обсуждались темы цифровой трансформации, управления распределёнными командами и
            построения data-driven компаний.
          </p>
        </div>
      </section>

      <section className="section py-8" id="speakers">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-white">Наши спикеры</h2>
          <Link href="/speakers" className="text-sm text-accent hover:underline">
            Все спикеры
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {speakers.map((speaker) => (
            <SpeakerCard key={speaker.id} speaker={speaker} />
          ))}
        </div>
      </section>

      <section className="section py-8" id="program">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-white">Программа конференции</h2>
          <Link href="/program" className="text-sm text-accent hover:underline">
            Детальная программа
          </Link>
        </div>
        <ProgramOverview />
      </section>

      <section className="section py-8">
        <h2 className="mb-6 text-2xl font-semibold text-white">Партнёры</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {partners.map((partner) => (
            <div key={partner} className="card flex h-20 items-center justify-center text-sm text-slate-300">
              {partner}
            </div>
          ))}
        </div>
      </section>

      <section className="section py-8">
        <div className="card">
          <h2 className="text-2xl font-semibold text-white">Контакты</h2>
          <p className="mt-3 text-slate-200">Email: {siteConfig.email}</p>
          <p className="mt-1 text-slate-200">Telegram: {siteConfig.telegram}</p>
        </div>
      </section>
    </div>
  );
}
