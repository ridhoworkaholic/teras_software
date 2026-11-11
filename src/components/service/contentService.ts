import type { ElementType } from "react";
import { Layers3, Settings2, Smartphone } from "lucide-react";

export type Service = {
  number: string;
  title: string;
  slug: string;
  description: string;
  features: string[];
  icon: ElementType;

  seo: {
    title: string;
    description: string;
    keywords: string[];
  };

  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };

  overview: {
    title: string;
    description: string;
  };

  introduction: {
    title: string;
    paragraphs: string[];
  };

  problems: {
    title: string;
    description: string;
  }[];

  solutions: {
    title: string;
    description: string;
  }[];

  featuresDetail: {
    title: string;
    description: string;
  }[];

  benefits: {
    title: string;
    description: string;
  }[];

  process: {
    number: string;
    title: string;
    description: string;
  }[];

  technologies: string[];

  idealFor: string[];

  faq: {
    question: string;
    answer: string;
  }[];

  cta: {
    title: string;
    description: string;
    button: string;
  };
};

export const SERVICES: Service[] = [
  {
    number: "01",
    title: "Website Development",
    slug: "jasa-pembuatan-website-umkm",

    description:
      "A professional website built around your business goals, customers, and long-term growth.",

    features: [
      "Business-focused structure",
      "Responsive experience",
      "SEO-ready architecture",
    ],

    icon: Layers3,

    seo: {
      title: "Jasa Pembuatan Website UMKM Profesional | Website Development",
      description:
        "Jasa pembuatan website UMKM yang profesional, responsive, dan SEO friendly. Bantu bisnis Anda tampil lebih kredibel dan mudah ditemukan secara online.",
      keywords: [
        "jasa pembuatan website umkm",
        "jasa pembuatan website bisnis",
        "website profesional",
        "jasa website perusahaan",
        "website responsive",
      ],
    },

    hero: {
      eyebrow: "Website Development",
      title: "Jasa Pembuatan Website UMKM yang Profesional dan Siap Berkembang",
      description:
        "Kami membantu UMKM membangun website profesional yang tidak hanya terlihat menarik, tetapi juga dirancang untuk meningkatkan kredibilitas, menjangkau pelanggan baru, dan mendukung pertumbuhan bisnis.",
    },

    overview: {
      title: "Website yang dibangun untuk kebutuhan bisnis Anda",
      description:
        "Website bisnis bukan sekadar halaman online. Website harus mampu menjelaskan bisnis dengan jelas, membangun kepercayaan pelanggan, dan memberikan pengalaman yang mudah digunakan di berbagai perangkat.",
    },

    introduction: {
      title: "Kenapa UMKM Membutuhkan Website Profesional",
      paragraphs: [
        "Di era digital, pelanggan sering mencari informasi bisnis secara online sebelum memutuskan untuk membeli atau menghubungi. Tanpa website, UMKM berisiko kehilangan calon pelanggan yang mencari referensi lebih lanjut.",
        "Website yang dirancang dengan baik dapat menjadi representasi digital bisnis Anda, menampilkan produk atau layanan, serta membangun kepercayaan sejak kunjungan pertama.",
      ],
    },

    problems: [
      {
        title: "Belum Memiliki Kehadiran Digital",
        description:
          "Banyak UMKM masih mengandalkan media sosial saja, sehingga sulit terlihat profesional dan kredibel di mata calon pelanggan baru.",
      },
      {
        title: "Website Lama Sulit Digunakan",
        description:
          "Website yang tidak responsive atau memiliki struktur membingungkan membuat pengunjung cepat meninggalkan halaman.",
      },
      {
        title: "Tidak Muncul di Pencarian Google",
        description:
          "Website tanpa dasar SEO yang baik sulit ditemukan oleh calon pelanggan yang mencari produk atau layanan sejenis.",
      },
    ],

    solutions: [
      {
        title: "Website yang Dibangun dari Kebutuhan Bisnis",
        description:
          "Kami memulai dengan memahami target pelanggan dan tujuan bisnis, agar struktur website benar-benar relevan.",
      },
      {
        title: "Desain Responsive di Semua Perangkat",
        description:
          "Website dioptimalkan agar tetap nyaman digunakan baik di desktop, tablet, maupun smartphone.",
      },
      {
        title: "Fondasi SEO Sejak Awal Pengembangan",
        description:
          "Struktur, metadata, dan performa website disiapkan agar lebih mudah ditemukan di mesin pencari.",
      },
    ],

    featuresDetail: [
      {
        title: "Struktur Halaman yang Jelas",
        description:
          "Navigasi dan informasi disusun agar pengunjung mudah memahami bisnis dan menemukan yang mereka cari.",
      },
      {
        title: "Performa Cepat",
        description:
          "Website dioptimalkan agar loading lebih cepat, meningkatkan pengalaman pengguna dan SEO.",
      },
      {
        title: "Siap Dikembangkan",
        description:
          "Struktur teknis dirancang agar mudah ditambah fitur baru seiring pertumbuhan bisnis.",
      },
    ],

    benefits: [
      {
        title: "Meningkatkan Kredibilitas",
        description:
          "Website profesional membantu bisnis terlihat lebih terpercaya di mata calon pelanggan.",
      },
      {
        title: "Mendukung Pemasaran",
        description:
          "Website dapat menjadi pusat informasi bisnis dan mendukung aktivitas digital marketing.",
      },
      {
        title: "SEO Ready",
        description:
          "Struktur website dirancang dengan mempertimbangkan kebutuhan SEO sejak awal pengembangan.",
      },
      {
        title: "Responsive",
        description:
          "Website dapat digunakan dengan nyaman melalui desktop, tablet, maupun smartphone.",
      },
    ],

    process: [
      {
        number: "01",
        title: "Discovery",
        description:
          "Memahami bisnis, target audience, kebutuhan, dan tujuan website.",
      },
      {
        number: "02",
        title: "Structure",
        description:
          "Menyusun struktur halaman dan informasi agar mudah dipahami pengguna.",
      },
      {
        number: "03",
        title: "Design",
        description:
          "Membuat tampilan visual yang sesuai dengan karakter dan positioning bisnis.",
      },
      {
        number: "04",
        title: "Development",
        description:
          "Mengembangkan website dengan teknologi modern dan responsive.",
      },
      {
        number: "05",
        title: "Launch",
        description: "Melakukan testing, optimasi, dan deployment website.",
      },
    ],

    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],

    idealFor: [
      "UMKM yang ingin memiliki kehadiran digital profesional",
      "Bisnis yang membutuhkan company profile online",
      "Usaha yang ingin meningkatkan kredibilitas di mata pelanggan",
    ],

    faq: [
      {
        question: "Apakah website bisa digunakan untuk UMKM?",
        answer:
          "Ya. Website dapat disesuaikan dengan kebutuhan UMKM, mulai dari company profile, katalog produk, hingga website dengan fitur yang lebih kompleks.",
      },
      {
        question: "Apakah website sudah responsive?",
        answer:
          "Ya. Website dirancang agar dapat digunakan dengan baik pada desktop, tablet, dan smartphone.",
      },
      {
        question: "Apakah website SEO friendly?",
        answer:
          "Kami membangun struktur website dengan memperhatikan aspek teknis SEO seperti struktur halaman, metadata, semantic HTML, performa, dan responsive experience.",
      },
    ],

    cta: {
      title: "Siap Membangun Website Profesional untuk Bisnis Anda?",
      description:
        "Mari diskusikan kebutuhan website Anda dan mulai membangun kehadiran digital yang lebih kredibel.",
      button: "Konsultasi Sekarang",
    },
  },

  {
    number: "02",
    title: "AI Automation",
    slug: "jasa-ai-automation",

    description:
      "Automate repetitive business processes, connect multiple applications, and build intelligent AI-powered workflows with n8n to improve operational efficiency.",

    features: [
      "Business Process Automation",
      "AI-Powered Workflow Integration",
      "API and Third-Party Application Integration",
    ],

    icon: Settings2,

    seo: {
      title: "Jasa n8n AI Automation & Workflow Automation untuk Bisnis",
      description:
        "Jasa AI Automation menggunakan n8n untuk mengotomatisasi proses bisnis, mengintegrasikan berbagai aplikasi, membangun AI chatbot, dan meningkatkan efisiensi operasional.",
      keywords: [
        "jasa n8n automation",
        "jasa AI automation",
        "workflow automation",
        "jasa otomatisasi bisnis",
        "n8n workflow development",
        "AI chatbot integration",
        "business process automation",
        "integrasi API otomatis",
        "AI agent development",
      ],
    },

    hero: {
      eyebrow: "n8n & AI Automation",
      title: "Otomatisasi Proses Bisnis dengan AI dan Workflow Automation",
      description:
        "Bangun workflow automation yang menghubungkan berbagai aplikasi, mengurangi pekerjaan manual, dan memanfaatkan AI untuk membantu bisnis bekerja lebih cepat, efisien, dan terstruktur.",
    },

    overview: {
      title: "Otomatisasi bisnis yang dimulai dari kebutuhan nyata",
      description:
        "Kami membantu bisnis mengidentifikasi proses yang dapat diotomatisasi, mengintegrasikan berbagai tools dan sistem menggunakan n8n, serta menghadirkan solusi berbasis AI untuk menyederhanakan pekerjaan operasional sehari-hari.",
    },

    introduction: {
      title: "Kenapa Bisnis Membutuhkan AI Automation",
      paragraphs: [
        "Banyak proses operasional bisnis masih dilakukan secara manual, mulai dari memindahkan data antar aplikasi, memproses pesanan, mengirim notifikasi, hingga membuat laporan. Proses berulang seperti ini menghabiskan waktu, meningkatkan risiko human error, dan menghambat produktivitas tim.",
        "Dengan workflow automation menggunakan n8n dan integrasi AI, berbagai proses tersebut dapat berjalan secara otomatis. Sistem dapat menghubungkan aplikasi, memproses informasi, menjalankan tugas berdasarkan kondisi tertentu, dan membantu tim mengambil keputusan dengan lebih efisien.",
      ],
    },

    problems: [
      {
        title: "Pekerjaan Operasional Terlalu Manual",
        description:
          "Tim menghabiskan banyak waktu untuk melakukan pekerjaan berulang seperti input data, memperbarui status pesanan, mengirim notifikasi, dan membuat laporan.",
      },
      {
        title: "Aplikasi Tidak Saling Terintegrasi",
        description:
          "Data tersebar di berbagai platform sehingga tim harus memindahkan informasi secara manual antara spreadsheet, CRM, database, dan aplikasi bisnis lainnya.",
      },
      {
        title: "Sulit Mengelola Data dalam Jumlah Besar",
        description:
          "Proses membaca, mengelompokkan, dan menganalisis informasi secara manual membutuhkan waktu serta berpotensi menimbulkan kesalahan.",
      },
      {
        title: "Respons Pelanggan Tidak Efisien",
        description:
          "Pertanyaan pelanggan, permintaan informasi, dan proses follow-up masih bergantung pada respons manual sehingga berisiko memperlambat pelayanan.",
      },
    ],

    solutions: [
      {
        title: "Automated Business Workflows",
        description:
          "Kami membangun workflow otomatis menggunakan n8n untuk menangani proses berulang seperti pengolahan pesanan, pembaruan data, notifikasi, dan pembuatan laporan.",
      },
      {
        title: "Seamless API Integration",
        description:
          "Menghubungkan berbagai aplikasi dan layanan melalui REST API, webhook, dan integrasi pihak ketiga agar data dapat mengalir secara otomatis.",
      },
      {
        title: "AI-Powered Data Processing",
        description:
          "Memanfaatkan AI untuk membantu membaca dokumen, mengklasifikasikan informasi, merangkum data, dan memproses input berdasarkan instruksi yang diberikan.",
      },
      {
        title: "Intelligent Chatbot & AI Agent",
        description:
          "Membangun chatbot dan AI agent yang dapat membantu menjawab pertanyaan, mengambil informasi dari sumber data, dan menjalankan workflow sesuai kebutuhan bisnis.",
      },
    ],

    featuresDetail: [
      {
        title: "Workflow Automation dengan n8n",
        description:
          "Membangun workflow otomatis berdasarkan trigger, kondisi, dan alur proses bisnis untuk mengurangi pekerjaan manual dan meningkatkan konsistensi operasional.",
      },
      {
        title: "AI Agent & Chatbot Integration",
        description:
          "Mengintegrasikan model AI ke dalam workflow untuk memahami pertanyaan, memproses informasi, dan membantu menjalankan tugas bisnis secara otomatis.",
      },
      {
        title: "API & Application Integration",
        description:
          "Menghubungkan sistem internal dan aplikasi pihak ketiga menggunakan REST API, webhook, serta berbagai integrasi yang tersedia di n8n.",
      },
      {
        title: "Automated Data Processing",
        description:
          "Mengotomatisasi pengumpulan, validasi, transformasi, dan distribusi data dari berbagai sumber ke sistem yang dibutuhkan.",
      },
      {
        title: "Automated Notification",
        description:
          "Mengirim notifikasi dan pembaruan informasi secara otomatis melalui platform komunikasi seperti Telegram, WhatsApp API, atau email.",
      },
      {
        title: "Business Reporting Automation",
        description:
          "Mengumpulkan dan mengolah data secara berkala untuk menghasilkan laporan operasional harian, mingguan, maupun bulanan.",
      },
    ],

    benefits: [
      {
        title: "Reduce Manual Work",
        description:
          "Mengurangi pekerjaan berulang sehingga tim dapat lebih fokus pada aktivitas yang memberikan nilai lebih bagi bisnis.",
      },
      {
        title: "Improve Operational Efficiency",
        description:
          "Mempercepat proses bisnis melalui workflow yang terstruktur dan dapat berjalan secara otomatis.",
      },
      {
        title: "Connected Business Systems",
        description:
          "Mengintegrasikan berbagai aplikasi dan sumber data dalam satu alur kerja yang saling terhubung.",
      },
      {
        title: "More Consistent Processes",
        description:
          "Mengurangi human error dengan proses otomatis yang mengikuti aturan dan kondisi bisnis yang telah ditentukan.",
      },
      {
        title: "Scalable Automation",
        description:
          "Workflow dapat dikembangkan dan disesuaikan seiring bertambahnya kebutuhan serta kompleksitas bisnis.",
      },
    ],

    process: [
      {
        number: "01",
        title: "Business Discovery",
        description:
          "Memahami proses bisnis, mengidentifikasi pekerjaan berulang, dan menentukan kebutuhan otomatisasi yang paling berdampak.",
      },
      {
        number: "02",
        title: "Workflow Design",
        description:
          "Merancang alur otomatisasi, menentukan trigger, kondisi, integrasi aplikasi, serta penggunaan AI jika diperlukan.",
      },
      {
        number: "03",
        title: "Development & Integration",
        description:
          "Membangun workflow menggunakan n8n, mengintegrasikan API dan layanan pihak ketiga, serta mengembangkan logika otomatisasi sesuai kebutuhan.",
      },
      {
        number: "04",
        title: "Testing & Deployment",
        description:
          "Melakukan pengujian workflow, menangani skenario error, mengoptimalkan proses, dan melakukan deployment agar siap digunakan.",
      },
    ],

    technologies: [
      "n8n",
      "OpenAI API",
      "REST API",
      "Webhooks",
      "JavaScript",
      "Telegram Bot API",
      "WhatsApp API",
      "Google Sheets",
      "PostgreSQL",
      "Firebase",
    ],

    idealFor: [
      "UMKM yang ingin mengotomatisasi proses operasional bisnis",
      "Perusahaan yang ingin mengintegrasikan berbagai aplikasi dan sistem",
      "Tim sales dan customer service yang membutuhkan chatbot dan otomatisasi follow-up",
      "Bisnis yang ingin mengotomatisasi pemrosesan pesanan dan laporan",
      "Startup yang ingin membangun AI-powered workflows",
      "Perusahaan yang ingin mengurangi pekerjaan administratif manual",
    ],

    faq: [
      {
        question: "Apa itu n8n dan bagaimana cara kerjanya?",
        answer:
          "n8n adalah platform workflow automation yang memungkinkan berbagai aplikasi dan layanan saling terhubung melalui alur kerja otomatis. Workflow dapat dijalankan berdasarkan trigger, jadwal, webhook, atau kondisi tertentu tanpa harus memproses setiap langkah secara manual.",
      },
      {
        question: "Apakah layanan ini hanya menggunakan AI?",
        answer:
          "Tidak. Kami juga menyediakan workflow automation tanpa AI, seperti integrasi API, sinkronisasi data, notifikasi otomatis, dan pembuatan laporan. AI digunakan apabila memang dapat memberikan manfaat tambahan pada proses bisnis.",
      },
      {
        question:
          "Apakah n8n bisa diintegrasikan dengan aplikasi yang sudah saya gunakan?",
        answer:
          "Bisa. n8n dapat menghubungkan berbagai layanan melalui integrasi yang tersedia, REST API, dan webhook. Ketersediaan integrasi akan disesuaikan dengan aplikasi dan akses API yang dimiliki.",
      },
      {
        question: "Apakah bisa membuat AI chatbot untuk bisnis?",
        answer:
          "Ya. Kami dapat membangun chatbot berbasis AI yang terintegrasi dengan platform komunikasi dan sumber data bisnis untuk membantu menjawab pertanyaan, memberikan informasi, serta menjalankan workflow tertentu.",
      },
      {
        question: "Apakah workflow dapat berjalan otomatis selama 24 jam?",
        answer:
          "Bisa, selama infrastruktur n8n dan layanan yang terhubung berjalan dengan baik. Kami juga dapat membantu menyiapkan konfigurasi deployment, error handling, dan monitoring sesuai kebutuhan.",
      },
      {
        question: "Apakah tersedia layanan maintenance?",
        answer:
          "Ya. Layanan maintenance dapat mencakup pemantauan workflow, penanganan error, penyesuaian integrasi API, dan pengembangan workflow baru sesuai kebutuhan bisnis.",
      },
    ],

    cta: {
      title: "Siap Mengotomatisasi Proses Bisnis Anda?",
      description:
        "Ceritakan proses bisnis yang ingin Anda otomatisasi. Kami akan membantu merancang solusi n8n dan AI automation yang sesuai dengan kebutuhan operasional bisnis Anda.",
      button: "Konsultasi Sekarang",
    },
  },

  {
    number: "03",
    title: "App Development",
    slug: "jasa-pembuatan-aplikasi-pos",

    description:
      "We build reliable digital applications that turn business ideas, workflows, and customer needs into useful products.",

    features: [
      "Custom digital products",
      "Mobile & web applications",
      "Scalable & maintainable systems",
    ],

    icon: Smartphone,

    seo: {
      title: "Jasa Pembuatan Aplikasi POS untuk Bisnis",
      description:
        "Jasa pembuatan aplikasi POS dan sistem custom yang disesuaikan dengan workflow bisnis Anda untuk mendukung operasional yang lebih efisien.",
      keywords: [
        "jasa pembuatan aplikasi pos",
        "jasa pembuatan aplikasi",
        "aplikasi kasir",
        "custom software development",
        "aplikasi bisnis",
      ],
    },

    hero: {
      eyebrow: "App Development",
      title: "Jasa Pembuatan Aplikasi POS untuk Mendukung Operasional Bisnis",
      description:
        "Kami membangun aplikasi yang disesuaikan dengan workflow bisnis, membantu mengurangi proses manual, dan memberikan sistem yang lebih terstruktur untuk operasional sehari-hari.",
    },

    overview: {
      title: "Aplikasi yang mengikuti workflow bisnis",
      description:
        "Setiap bisnis memiliki proses yang berbeda. Karena itu, aplikasi dikembangkan berdasarkan kebutuhan dan workflow aktual bisnis, bukan sekadar menggunakan template yang sama untuk semua perusahaan.",
    },

    introduction: {
      title: "Kenapa Bisnis Membutuhkan Aplikasi Custom",
      paragraphs: [
        "Proses manual seperti pencatatan transaksi menggunakan buku atau spreadsheet rentan terhadap kesalahan dan sulit dipantau seiring berkembangnya bisnis.",
        "Aplikasi yang dibangun sesuai workflow bisnis membantu operasional menjadi lebih terstruktur, efisien, dan mudah dipantau secara real-time.",
      ],
    },

    problems: [
      {
        title: "Proses Manual yang Rentan Kesalahan",
        description:
          "Pencatatan transaksi dan stok secara manual berisiko menimbulkan kesalahan data dan memakan waktu lebih lama.",
      },
      {
        title: "Sulit Memantau Operasional",
        description:
          "Tanpa sistem terpusat, pemilik bisnis kesulitan memantau penjualan, stok, dan laporan secara real-time.",
      },
      {
        title: "Sistem Template yang Tidak Sesuai Kebutuhan",
        description:
          "Aplikasi generik seringkali tidak dapat mengikuti workflow spesifik bisnis, sehingga tetap membutuhkan penyesuaian manual.",
      },
    ],

    solutions: [
      {
        title: "Analisis Workflow Bisnis",
        description:
          "Kami mempelajari proses bisnis yang sudah berjalan sebelum menentukan arsitektur sistem yang tepat.",
      },
      {
        title: "Pengembangan Sistem Custom",
        description:
          "Aplikasi dikembangkan sesuai kebutuhan spesifik, bukan menggunakan template generik.",
      },
      {
        title: "Sistem yang Dapat Dikembangkan",
        description:
          "Arsitektur dirancang agar mudah ditambahkan fitur baru seiring pertumbuhan bisnis.",
      },
    ],

    featuresDetail: [
      {
        title: "Manajemen Transaksi",
        description:
          "Mencatat dan mengelola transaksi penjualan secara terstruktur dan real-time.",
      },
      {
        title: "Manajemen Stok",
        description:
          "Memantau ketersediaan stok produk secara otomatis untuk menghindari kesalahan pencatatan.",
      },
      {
        title: "Laporan Bisnis",
        description:
          "Menyediakan laporan penjualan dan operasional untuk membantu pengambilan keputusan.",
      },
    ],

    benefits: [
      {
        title: "Custom Workflow",
        description:
          "Sistem dapat disesuaikan dengan proses bisnis yang sudah berjalan.",
      },
      {
        title: "Operational Efficiency",
        description:
          "Membantu mengurangi pekerjaan manual dan proses yang berulang.",
      },
      {
        title: "Scalable Architecture",
        description:
          "Sistem dirancang agar dapat dikembangkan ketika kebutuhan bisnis bertambah.",
      },
    ],

    process: [
      {
        number: "01",
        title: "Requirement",
        description: "Mengidentifikasi kebutuhan dan workflow bisnis.",
      },
      {
        number: "02",
        title: "Architecture",
        description:
          "Menentukan struktur sistem, database, API, dan teknologi.",
      },
      {
        number: "03",
        title: "Development",
        description:
          "Mengembangkan aplikasi berdasarkan requirement yang telah disepakati.",
      },
      {
        number: "04",
        title: "Testing",
        description:
          "Melakukan testing untuk memastikan sistem berjalan sesuai kebutuhan.",
      },
      {
        number: "05",
        title: "Deployment",
        description:
          "Melakukan deployment dan membantu proses implementasi sistem.",
      },
    ],

    technologies: ["React", "Node.js", "PostgreSQL", "React Native"],

    idealFor: [
      "Bisnis retail yang membutuhkan sistem kasir digital",
      "Usaha yang ingin mendigitalisasi operasional manual",
      "Perusahaan yang membutuhkan sistem custom sesuai workflow",
    ],

    faq: [
      {
        question: "Apakah aplikasi bisa dibuat sesuai kebutuhan bisnis?",
        answer:
          "Ya. Sistem dapat dikembangkan berdasarkan workflow dan kebutuhan spesifik bisnis.",
      },
      {
        question: "Apakah bisa membuat aplikasi mobile?",
        answer:
          "Ya. Kami dapat membantu pengembangan aplikasi mobile maupun web application sesuai kebutuhan produk.",
      },
    ],

    cta: {
      title: "Butuh Aplikasi yang Sesuai dengan Workflow Bisnis Anda?",
      description:
        "Mari diskusikan kebutuhan sistem Anda dan bangun aplikasi yang benar-benar mendukung operasional bisnis.",
      button: "Konsultasi Sekarang",
    },
  },
];
