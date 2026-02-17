import type { Metadata } from "next";
import { SpeakerCard } from "@/components/speaker-card";
import { speakers } from "@/data/speakers";

export const metadata: Metadata = {
  title: "Спикеры — IT Лидер 2026",
  description: "Эксперты международной конференции IT Лидер 2026."
};

export default function SpeakersPage() {
  return (
    <section className="section py-12 md:py-16">
      <h1 className="text-3xl font-semibold text-white">Спикеры IT Лидер 2026</h1>
      <p className="mt-3 max-w-3xl text-slate-200">
        Лидеры индустрии из fintech, SaaS, telecom и enterprise-сегмента, формирующие
        технологическую повестку региона.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {speakers.map((speaker) => (
          <SpeakerCard key={speaker.id} speaker={speaker} />
        ))}
      </div>
    </section>
  );
}
