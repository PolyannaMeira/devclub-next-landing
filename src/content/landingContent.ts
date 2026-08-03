export type FormationCard = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  color: string;
};

export type Mentor = {
  name: string;
  area: string;
  spec: string;
  schedule: string;
  avatar: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  desc: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

export type TerminalLine = {
  type: "in" | "out";
  text: string;
};

export const heroContent = {
  eyebrow: "DevClub",
  titleLines: ["O futuro não espera.", "Ele programa."],
  description: "O lugar onde programadores viram referência.",
  primaryCta: "Explorar formações",
  secondaryCta: "Iniciar carreira",
  
};

export const formationCards: FormationCard[] = [
  {
    id: "fullstack-js",
    title: "Formação Fullstack JavaScript",
    description: "Domine o desenvolvimento web completo. Do front-end com React ao back-end com Node.js, bancos de dados e deploy em produção.",
    tech: ["React", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
    color: "from-emerald-400/30 to-cyan-500/10",
  },
  {
    id: "frontend",
    title: "Formação Front-end",
    description: "Especialize-se em front-end moderno com React. Interfaces performáticas, acessíveis e com as tecnologias mais exigidas pelo mercado.",
    tech: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Figma"],
    color: "from-fuchsia-400/30 to-purple-500/10",
  },
  {
    id: "backend",
    title: "Formação Back-end",
    description: "Construa APIs robustas e escaláveis com Node.js. Arquitetura sólida, bancos de dados relacionais e deploy cloud.",
    tech: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "AWS"],
    color: "from-amber-400/30 to-orange-500/10",
  },
  {
    id: "mobile",
    title: "Formação Mobile",
    description: "Desenvolva apps nativos para iOS e Android com React Native. Um código, duas plataformas, experiência real de produto.",
    tech: ["React Native", "Expo", "TypeScript", "Firebase"],
    color: "from-cyan-400/30 to-blue-500/10",
  },
  {
    id: "mba-ia",
    title: "MBA em Inteligência Artificial",
    description: "Pós-graduação reconhecida pelo MEC. Sistemas inteligentes, LLMs e arquitetura de agentes IA aplicados em produção.",
    tech: ["Python", "LangChain", "RAG", "OpenAI API", "Vector DB"],
    color: "from-lime-400/30 to-green-500/10",
  },
];

export const mentors: Mentor[] = [
  { name: "Rafa Ballerini", area: "FullStack",  spec: "React, Node, Arquitetura",    schedule: "Ter/Qui — 20h", avatar: "https://i.pravatar.cc/150?img=12" },
  { name: "Ana Souza",      area: "IA",         spec: "LangChain, RAG, Agentes",     schedule: "Seg/Qua — 19h", avatar: "https://i.pravatar.cc/150?img=47" },
  { name: "Diego Lima",     area: "Carreira",   spec: "Entrevistas, LinkedIn",       schedule: "Sex — 18h",     avatar: "https://i.pravatar.cc/150?img=33" },
  { name: "Marina Alves",   area: "Backend",    spec: "Node, DDD, Microserviços",   schedule: "Ter — 21h",     avatar: "https://i.pravatar.cc/150?img=56" },
  { name: "João Pedro",     area: "DevOps",     spec: "AWS, Docker, K8s",           schedule: "Qua — 20h",     avatar: "https://i.pravatar.cc/150?img=8"  },
  { name: "Clara Nunes",    area: "Frontend",   spec: "React, Performance, DX",     schedule: "Qui — 19h",     avatar: "https://i.pravatar.cc/150?img=44" },
];

export const stats = [
  { n: "+55k", label: "alunos" },
  { n: "95%", label: "empregabilidade" },
  { n: "+60", label: "empresas" },
  { n: "4.9★", label: "avaliação" },
];

export type Company = {
  name: string;
  logo: string;
};

export const companies: Company[] = [
  { name: "Nubank",        logo: "/logos/logo_Nubank.jpeg",        },
  { name: "iFood",         logo: "/logos/log_ifood.png",           },
  { name: "Stone",         logo: "/logos/logo_stone.jpeg",          },
  { name: "Mercado Livre", logo: "/logos/logo_mercado-livre.jpeg",  },
  { name: "XP Inc",        logo: "/logos/logo_XP.png",              },
  { name: "TOTVS",         logo: "/logos/logo_totvs.png",           },
  { name: "Unimed",        logo: "/logos/logo_unimed.png",          },
  { name: "CVC",           logo: "/logos/logo_cvc.png",             },
  { name: "Domestika",     logo: "/logos/logo_domestika.png",       },
  { name: "PicPay",        logo: "/logos/logo_picpay.jpeg",         },
  { name: "C6 Bank",       logo: "/logos/logo_C6Bank.png",          },
  { name: "Loft",          logo: "/logos/logo_loft.png",            },
];

export const timelineMilestones: TimelineItem[] = [
  { year: "2019", title: "Início", desc: "Primeiros alunos, primeiras contratações." },
  { year: "2020", title: "Novas formações", desc: "Transformando Currículos." },
  { year: "2021", title: "10.000 devs", desc: "A comunidade cresce em escala." },
  { year: "2023", title: "Formação IA", desc: "LangChain, RAG, Agentes." },
  { year: "2025", title: "MBA Dev", desc: "Arquitetura e liderança técnica." },
  { year: "2026", title: "Next", desc: "Uma nova geração de referências." },
];

export const testimonials: Testimonial[] = [
  { name: "Lucas M.",  role: "Dev @ Nubank",       quote: "Saí do zero e fui contratado em 8 meses. A estrutura é absurda.",          avatar: "https://i.pravatar.cc/150?img=11" },
  { name: "Bia R.",    role: "Eng IA @ iFood",     quote: "A trilha de IA me deu contexto real de agentes em produção.",              avatar: "https://i.pravatar.cc/150?img=25" },
  { name: "Pedro C.", role: "FullStack @ Stone",   quote: "Mentoria 1:1 mudou meu jogo de entrevistas técnicas.",                    avatar: "https://i.pravatar.cc/150?img=15" },
  { name: "Camila F.", role: "Frontend @ Loft",    quote: "Comunidade é o diferencial. Tem sempre alguém para ajudar.",             avatar: "https://i.pravatar.cc/150?img=38" },
  { name: "Rafael T.", role: "DevOps @ PicPay",    quote: "MBA Dev me preparou para o próximo salto de carreira.",                  avatar: "https://i.pravatar.cc/150?img=18" },
  { name: "Julia S.",  role: "Backend @ C6",       quote: "Do primeiro commit à contratação, sem enrolação.",                       avatar: "https://i.pravatar.cc/150?img=49" },
];

export const terminalInitialLines: TerminalLine[] = [
  { type: "out", text: "devclub-next v1.0.0 — sistema pronto" },
  { type: "out", text: "digite 'start' para iniciar sua carreira" },
];


export const whatsappUrl =
  "https://wa.me/5511999999999?text=Olá!%20Quero%20abrir%20minha%20matrícula%20no%20DevClub%20Next%20e%20iniciar%20minha%20carreira%20em%20tecnologia.";
