import Image from "next/image";
import type { Speaker } from "@/data/speakers";

type SpeakerCardProps = {
  speaker: Speaker;
};

export function SpeakerCard({ speaker }: SpeakerCardProps) {
  return (
    <article className="card flex h-full flex-col gap-4 transition hover:-translate-y-0.5 hover:border-accent/70">
      <div className="relative h-52 overflow-hidden rounded-xl">
        <Image
          src={speaker.image}
          alt={speaker.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-white">{speaker.name}</h3>
        <p className="text-sm text-slate-300">
          {speaker.role} · {speaker.company}
        </p>
        <p className="text-sm text-slate-200">{speaker.description}</p>
      </div>
      <p className="rounded-lg border border-slate-600 bg-slate-900/40 px-3 py-2 text-sm text-slate-200">
        Тема: {speaker.topic}
      </p>
      <button className="mt-auto w-fit rounded-lg bg-accent px-4 py-2 text-sm font-medium text-slate-950 transition hover:opacity-90">
        Подробнее
      </button>
    </article>
  );
}
