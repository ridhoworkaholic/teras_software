export type ProjectCategory = "web" | "app" | "automation";

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  role: string;
  category: ProjectCategory;
  images?: string[];
  link?: string;
}

export interface Service {
  id: string;
  title: string;
  price: string;
  description: string;
  features: string[];
  note?: string;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const CONTACT = {
  whatsapp: "6289629656884",
  email: "terasoftware10@gmail.com",
  whatsappLink:
    "https://wa.me/6289629656884?text=Halo, saya tertarik untuk berdiskusi tentang project.",
};

export const PROJECTS: Project[] = [
  // Web Projects
  {
    id: "web-lydia",
    title: "Lydia Zumba",
    description:
      "Website personal untuk instruktur Zumba dan senam aerobik, menampilkan profil, jadwal kelas, dan kontak.",
    stack: ["NextJs", "Tailwind"],
    role: "Full Development",
    category: "web",
    images: ["/portfolio/Desktop_-_6.png"],
    link: "https://www.zumbajakarta.com/",
  },

  {
    id: "web-travelumroh",
    title: "Baitullah Mubarak Wisata",
    description:
      "Biro perjalanan Umroh dan Haji resmi Kemenag RI. Layanan premium, pembimbing berpengalaman, hotel dekat Masjidil Haram & Nabawi, dan harga transparan.",
    stack: ["ReactJs", "Tailwind"],
    role: "Full Development",
    category: "web",
    images: ["/portfolio/travel-umroh.png"],
    link: "https://travel-umroh-haji.netlify.app/",
  },
  {
    id: "web-javanice",
    title: "PT Javanice Indonesia",
    description:
      "Website company profile untuk perusahaan, menampilkan profil bisnis, layanan, dan informasi kontak profesional.",
    stack: ["NextJs", "Tailwind"],
    role: "Full Development",
    category: "web",
    images: ["/portfolio/Screenshot_2025-06-28_143115.png"],
  },
  {
    id: "web-yadika",
    title: "SMA Yadika",
    description:
      "Website resmi sekolah SMA Yadika, memuat informasi akademik, kegiatan, dan penerimaan siswa baru.",
    stack: ["NextJs", "Tailwind"],
    role: "Full Development",
    category: "web",
    images: ["/portfolio/Screenshot 2026-06-10 223826.png"],
    link: "https://www.smayadika1jakarta.sch.id/",
  },
  // App Projects
  {
    id: "app-aralia",
    title: "Aralia",
    description:
      "Aralia is an Employee Self-Service (ESS) mobile application developed for Pegadaian to simplify and digitize employee administrative processes. The application provides employees with convenient access to essential HR services, including attendance management, overtime submissions, leave requests, attendance confirmations, and employee resignation processes. By bringing these workflows into a single mobile application, Aralia helps streamline internal administrative processes and improve accessibility for employees.",
    stack: ["Flutter"],
    role: "Mobile Development",
    category: "app",
    images: ["/portfolio/aralia.png"],
  },
  {
    id: "app-kamitolong",
    title: "KamiTolong",
    description:
      "KamiTolong is a service marketplace mobile application designed to connect people who need services with individuals or providers offering them. The platform simplifies the process of discovering, promoting, and communicating about services through a single digital ecosystem. Users can browse services based on categories and locations, publish service advertisements, and communicate directly with other users through an integrated real-time chat system. Release on Play Store and App Store",
    stack: ["Flutter"],
    role: "Mobile Development",
    category: "app",
    images: ["/portfolio/kt.png"],
    link: "https://play.google.com/store/apps/details?id=com.kamitolong.mobile&pcampaignid=web_share",
  },

  {
    id: "app-rodaroda",
    title: "RodaRoda",
    description:
      "Roda-Roda is an automotive e-commerce platform specifically designed for purchasing and selling car spare parts. The platform aims to simplify the process of finding and purchasing automotive components through a digital shopping experience.",
    stack: ["Flutter"],
    role: "Mobile Development",
    category: "app",
    images: ["/portfolio/rodaroda.png"],
  },

  {
    id: "automation-aileads",
    title: "AI Leads Management",
    description:
      "An AI-powered lead management workflow built with n8n to automate lead processing, analyze potential customers using Gemini AI, and organize lead data into Google Sheets and PostgreSQL for more efficient tracking and management.",
    stack: ["n8n", "Javascript", "Postgres", "Google Sheet", "GeminiAI"],
    role: "AI Automation",
    category: "automation",
    images: ["/portfolio/hero-banner.png"],
  },

  {
    id: "automation-cvscreening",
    title: "AI CV Screening Automations",
    description:
      "An intelligent AI-powered recruitment automation system built with n8n and Google Gemini AI to streamline the hiring process. This automated CV screening workflow analyzes resumes, extracts candidate skills and work experience, evaluates applicants against job requirements, and automatically ranks candidates based on qualification scores. Qualified candidates receive automated interview invitations with Google Meet links through an integrated Google Calendar and email workflow, helping businesses reduce manual HR tasks and accelerate candidate selection.",
    stack: ["n8n", "Javascript", "Postgres", "Google Sheet", "GeminiAI"],
    role: "AI Automation",
    category: "automation",
    images: ["/portfolio/cv_screening.png"],
  },

  {
    id: "automation-chatbotai",
    title: "AI Chat Bot",
    description:
      "An AI-powered WhatsApp chatbot solution developed using n8n and Google Gemini AI to automate customer service, business inquiries, and order management. This intelligent WhatsApp automation workflow understands customer messages, provides automated responses to product and service inquiries, retrieves product details, prices, and stock availability from Google Sheets, and processes customer orders automatically. By combining conversational AI with automated business workflows, this solution helps businesses improve customer engagement, reduce repetitive manual tasks, and deliver faster customer support around the clock.",
    stack: ["n8n", "Javascript", "Postgres", "Google Sheet", "GeminiAI"],
    role: "AI Automation",
    category: "automation",
    images: ["/portfolio/chat_bot.png"],
  },
];

export const SERVICES: Service[] = [
  {
    id: "website",
    title: "Website Company Profile",
    price: "Rp 1.500.000",
    description:
      "Website profesional untuk bisnis Anda, sudah termasuk domain.",
    features: [
      "Desain responsif (desktop & mobile)",
      "Domain .com (1 tahun)",
      "Hingga 5 halaman standar",
      "Free maintenance 1 bulan",
      "Integrasi WhatsApp",
    ],
    note: "Tambah halaman setelah deploy = biaya tambahan",
  },
  {
    id: "ai-automation",
    title: "AI Automations",
    price: "Sesuai Fitur",
    description:
      "Otomatisasi proses bisnis menggunakan n8n dan AI untuk mengurangi pekerjaan manual, mengintegrasikan berbagai aplikasi, serta meningkatkan efisiensi operasional bisnis.",
    features: [
      "Workflow automation menggunakan n8n",
      "Integrasi REST API dan Webhook",
      "Integrasi AI menggunakan Gemini AI atau OpenAI",
      "Integrasi aplikasi seperti Google Sheets, Telegram, dan WhatsApp API",
      "Setup dan konfigurasi workflow automation",
      "Testing dan optimasi workflow",
      "Basic error handling dan dokumentasi workflow",
    ],
  },
  {
    id: "android-app",
    title: "Aplikasi Android",
    price: "Sesuai Fitur",
    description: "Aplikasi Android custom sesuai kebutuhan bisnis Anda.",
    features: [
      "Menggunakan Flutter",
      "Rencana biaya detail di awal",
      "Desain UI + Development",
      "Dokumentasi teknis",
      "Support deployment ke Play Store",
    ],
    note: "Tambah fitur di tengah development = biaya tambahan",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "step-1",
    title: "Diskusi",
    description:
      "Ceritakan kebutuhan dan ide project Anda via WhatsApp atau meeting.",
  },
  {
    id: "step-2",
    title: "Penawaran & Scope",
    description: "Saya kirimkan penawaran harga dan detail scope pekerjaan.",
  },
  {
    id: "step-3",
    title: "Pengerjaan",
    description: "Proses development dengan update progress berkala.",
  },
  {
    id: "step-4",
    title: "Serah Terima",
    description:
      "Final review, revisi (jika ada), dan serah terima source code.",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Bagaimana kebijakan revisi?",
    answer:
      "Website: revisi minor selama periode maintenance. UI Design: maksimal 3x revisi setelah desain di-fix. Aplikasi: sesuai kesepakatan di scope awal.",
  },
  {
    id: "faq-2",
    question: "Berapa lama maintenance gratis?",
    answer:
      "Website company profile mendapat free maintenance 1 bulan setelah serah terima. Maintenance mencakup bug fix dan update minor.",
  },
  {
    id: "faq-3",
    question: "Bagaimana jika ingin menambah fitur/halaman?",
    answer:
      "Penambahan fitur atau halaman di luar scope awal akan dikenakan biaya tambahan. Harga akan dikomunikasikan sebelum pengerjaan.",
  },
  {
    id: "faq-4",
    question: "Metode pembayaran seperti apa?",
    answer:
      "Pembayaran via transfer bank. Biasanya 50% di awal, 50% setelah serah terima. Bisa dinegosiasikan sesuai project.",
  },
  {
    id: "faq-5",
    question: "Berapa estimasi waktu pengerjaan?",
    answer:
      "Website: 1–2 minggu. UI Design: 3–7 hari. Aplikasi: sesuai kompleksitas fitur, estimasi akan dijelaskan di penawaran.",
  },
];
