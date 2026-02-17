export type ProgramDay = {
  day: string;
  focus: string;
  sessions: { time: string; title: string; speaker: string }[];
};

export const program: ProgramDay[] = [
  {
    day: "День 1 · 18 сентября",
    focus: "Стратегия, leadership, digital transformation",
    sessions: [
      {
        time: "10:00",
        title: "Ключевой доклад: IT-стратегия 2026 в эпоху неопределённости",
        speaker: "Elena Kovalenko"
      },
      {
        time: "11:30",
        title: "Лидерство в инженерных командах: как удерживать темп изменений",
        speaker: "Marcus Rein"
      },
      {
        time: "14:00",
        title: "Digital transformation: измеримые результаты, а не презентации",
        speaker: "Aida Sarsenova"
      },
      {
        time: "16:00",
        title: "Панельная дискуссия CTO: баланс инноваций и операционной стабильности",
        speaker: "Участники конференции"
      }
    ]
  },
  {
    day: "День 2 · 19 сентября",
    focus: "Архитектура, data, DevOps, AI",
    sessions: [
      {
        time: "10:00",
        title: "Data Governance и поддержка enterprise-платформ",
        speaker: "Pavel Savostin"
      },
      {
        time: "11:30",
        title: "Highload-архитектура: эволюция платформы под рост нагрузки",
        speaker: "Timur Akhmetov"
      },
      {
        time: "14:00",
        title: "DevOps как организационная практика: SRE, метрики и культура",
        speaker: "Marcus Rein"
      },
      {
        time: "15:30",
        title: "AI для IT-руководителя: где реальная ценность для бизнеса",
        speaker: "Elena Kovalenko"
      }
    ]
  }
];
