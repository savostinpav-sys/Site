export type Speaker = {
  id: string;
  name: string;
  role: string;
  company: string;
  topic: string;
  description: string;
  image: string;
};

export const speakers: Speaker[] = [
  {
    id: "pavel-savostin",
    name: "Pavel Savostin",
    role: "Head of Technical Support / IT Team Lead",
    company: "DIS Group",
    topic:
      "Data Governance и управление командами поддержки в сложных enterprise-системах",
    description:
      "Более 10 лет опыта в IT. Руководитель команды технической поддержки решений в области управления данными и интеграции. Специализация — построение процессов поддержки, SLA-метрики, лицензирование enterprise-продуктов и взаимодействие с вендорами.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "elena-kovalenko",
    name: "Elena Kovalenko",
    role: "Chief Technology Officer",
    company: "NovaPay Global",
    topic: "Как строить устойчивую fintech-платформу в условиях международного роста",
    description:
      "CTO международной fintech-компании с опытом масштабирования платёжных решений в 9 регионах. В фокусе: reliability engineering, комплаенс и time-to-market.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "marcus-rein",
    name: "Marcus Rein",
    role: "VP Engineering",
    company: "CloudDesk SaaS",
    topic: "Эволюция инженерной культуры: от feature factory к продуктовой ответственности",
    description:
      "VP Engineering в SaaS-компании с распределённой командой в 6 странах. Развивает инженерные практики, KPI команд и зрелый процесс delivery.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "aida-sarsenova",
    name: "Aida Sarsenova",
    role: "Chief Information Officer",
    company: "KZ Telecom Group",
    topic: "Трансформация IT-функции в телекоме: от сервисного центра к бизнес-партнёру",
    description:
      "CIO крупной телеком-компании, отвечает за цифровую трансформацию и модернизацию legacy-ландшафта. Эксперт в области операционной эффективности и управления изменениями.",
    image:
      "https://images.unsplash.com/photo-1551836022-8b2858c9c69b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "timur-akhmetov",
    name: "Timur Akhmetov",
    role: "Principal Highload Architect",
    company: "Scaleflow Systems",
    topic: "Архитектура highload-платформ: отказоустойчивость, observability и стоимость владения",
    description:
      "Архитектор высоконагруженных систем с практикой проектирования платформ для десятков миллионов пользователей. Специализация — microservices, event-driven подход и производительность.",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80"
  }
];
