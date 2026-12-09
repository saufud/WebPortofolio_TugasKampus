import habitsenseImg from '../assets/proyek/habitsense.webp'
import redfaceImg from '../assets/proyek/BrandredFaceWorld.webp'
import portfolioImg from '../assets/proyek/portofoilioUtama.webp'
import reminderKuImg from '../assets/proyek/ReminderKu.webp'
import saneduImg from '../assets/proyek/saneedu.webp'

/**
 * Daftar proyek untuk section Projects (`src/sections/Projects.jsx`).
 */
export const PROJECTS = [
  {
    id: 'habitsense',
    title: 'HabitSense — AI Calorie & Lifestyle Web App',
    category: 'Fullstack',
    projectType: 'Capstone Project (Team)',
    filterTags: ['Fullstack', 'Backend'],
    role: 'Fullstack & Backend Developer',
    description:
      'Platform web penentuan kebutuhan kalori berbasis AI yang dibangun secara kolaboratif bersama tim AI & Data Science. Mencakup arsitektur RESTful API, autentikasi aman (JWT, verifikasi email, Google OAuth), deployment backend di Railway, serta integrasi komponen frontend.',
    techStack: [
      'Node.js',
      'Express.js',
      'React.js',
      'PostgreSQL',
      'Supabase',
      'JWT & OAuth',
      'Railway',
    ],
    highlights: [
      'RESTful API Architecture',
      'Google OAuth & JWT Auth',
      'Cross-functional AI Team',
    ],
    teamMembers: [
      { name: 'Saufud Alehan', major: 'SI', university: 'Universitas Pamulang', isSelf: true },
      { name: 'Aisyah Rahmawati', major: 'TI', university: 'Universitas Pamulang' },
      { name: 'Renajwa Naylafasya', major: 'SI', university: 'Telkom University' },
      { name: 'Dita Faradila', major: 'SI', university: 'Telkom University' },
      { name: 'Ranuh Firham', major: 'TI', university: 'Universitas Negeri Surabaya' },
      { name: 'Ingmareza Nistyo', major: 'TI', university: 'Universitas Negeri Surabaya' },
    ],
    image: habitsenseImg,
    githubUrl: 'https://github.com/rannsvy/HabitSense',
    liveUrl: 'https://habitsense.vercel.app/',
  },
  {
    id: 'smart-landing-denim',
    title: 'Smart Landing Page — UMKM Brand Denim Serang (RedFace World)',
    category: 'AI & Web',
    projectType: 'Program Project',
    filterTags: ['AI & Web'],
    role: 'AI Web Developer (CREATech Future Talents — Kemenekraf x Google)',
    description:
      'Inovasi digital berupa smart landing page interaktif untuk UMKM brand denim asal Serang yang mengintegrasikan fitur berbasis AI untuk meningkatkan interaksi pengguna dan konversi penjualan.',
    techStack: [
      'React.js',
      'Tailwind CSS',
      'AI Integration',
      'Vibe Coding Workflow',
    ],
    highlights: [
      'Top 30 CREATech Track AI Project',
      'AI-Powered User Interaction',
      'MSME Digitalization',
    ],
    image: redfaceImg,
    githubUrl: 'https://github.com/saufud',
    liveUrl: 'https://redface-world.ai.studio/',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Web Portfolio & Showcase',
    category: 'Fullstack',
    projectType: 'Personal Project',
    filterTags: ['Fullstack', 'AI & Web'],
    role: 'Creator & Developer',
    description:
      'Website portofolio interaktif berbasis web modern yang dirancang dengan optimasi Search Engine Optimization (SEO) hingga terindeks optimal di Google, dibangun menggunakan alur kerja AI-assisted engineering berkecepatan tinggi.',
    techStack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'SEO',
      'Google Search Console',
    ],
    highlights: [
      'Google SEO Indexed',
      'Modern Interactive UI',
      'High-Velocity AI Workflow',
    ],
    image: portfolioImg,
    githubUrl: 'https://github.com/saufud',
    liveUrl: 'https://saufud.my.id/',
  },
  {
    id: 'reminderku',
    title: 'ReminderKu — Personal Deadline Manager',
    category: 'Fullstack',
    projectType: 'Tugas Kampus',
    filterTags: ['Fullstack'],
    role: 'Fullstack & Mobile Web Developer',
    description:
      'Aplikasi pengelola deadline pribadi dengan dashboard ringkasan agenda aktif, pengelompokan kategori, filter prioritas tugas, dan pengingat jadwal terdekat dalam antarmuka mobile-first yang bersih.',
    techStack: [
      'flutter',
      'gemini API',
      'FireBase',
      'REST API',
    ],
    highlights: [
      'Priority & Category Filtering',
      'Active Deadline Dashboard',
      'Mobile-First UI Design',
    ],
    image: reminderKuImg,
    imageFit: 'contain',
    githubUrl: 'https://github.com/saufud',
    liveUrl: '',
  },
  {
    id: 'sanedu-ai-edu',
    title: 'Sanedu — AI-Edu Minat & Bakat Platform',
    category: 'AI & Web',
    projectType: 'Capstone Project (Team)',
    filterTags: ['AI & Web', 'Fullstack'],
    role: 'AI & Fullstack Web Developer',
    description:
      'Platform tes minat dan bakat interaktif berbasis AI untuk siswa SMA/SMK yang memetakan profil kepribadian RIASEC dalam grafik radar serta menghasilkan rekomendasi jurusan kuliah secara cepat.',
    techStack: [
      'React.js',
      'Tailwind CSS',
      'AI Analysis',
      'Data Visualization',
    ],
    highlights: [
      'RIASEC Radar Interest Map',
      'AI Major Recommendation',
      'Interactive Student Assessment',
    ],
    teamMembers: [
      { name: 'Saufud Alehan', major: 'SI', university: 'Universitas Pamulang', isSelf: true },
      { name: 'Arqan Purusa Eryan', major: 'TI', university: 'Universitas Lampung' },
      { name: 'Raditya Mulya Akbar', major: 'TI', university: 'Politeknik Negeri Ujung Pandang' },
      { name: 'Mh. Kholil', major: 'TI', university: 'Politeknik Negeri Jember' },
      { name: 'Donna Sabela', major: 'Akuntansi', university: 'Universitas Indonesia' },
      { name: 'Evelin Alim Natadjaja', major: 'SI', university: 'Universitas Ciputra Surabaya' },
    ],
    image: saneduImg,
    githubUrl: 'https://github.com/saufud',
    liveUrl: '',
  },
];
