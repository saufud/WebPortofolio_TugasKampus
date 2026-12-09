import bnspJuniorWebImg from '../assets/certificate/sertifikasi-junior-web.webp'
import pbiEvermosBackendImg from '../assets/certificate/pbi-evermos-backend.webp'
import codingCampGradImg from '../assets/certificate/sertifikat_penyelesaian.webp'
import googleAiImg from '../assets/certificate/googleAI.webp'
import bdtEkrafImg from '../assets/certificate/BDT_kelulusan.webp'
import dicodingBackendImg from '../assets/certificate/fundamendtal-BE.webp'
import dicodingReactImg from '../assets/certificate/fundamental-React.webp'
import ibmGraniteImg from '../assets/certificate/IBM_codeGeneration.webp'

/**
 * Daftar sertifikat resmi untuk section Certificates (`src/sections/Certificates.jsx`).
 * Seluruh gambar di-import langsung dari `src/assets/certificate/`.
 */
export const CERTIFICATES = [
  {
    id: 'bnsp-junior-web-dev',
    title: 'Sertifikat Kompetensi — Pengembang Web Pratama (Junior Web Developer)',
    issuer: 'BNSP — LSP BPPTIK',
    period: 'Nov 2025 – Nov 2028',
    credentialId: 'No. Reg. J.1389.01410.2025',
    description:
      'Sertifikasi kompetensi nasional pada bidang Pemrograman dan Pengembangan Perangkat Lunak melalui Program Pemberdayaan Sertifikasi Komdigi.',
    image: bnspJuniorWebImg,
  },
  {
    id: 'pbi-evermos-backend',
    title: 'Evermos Backend Developer — Project-Based Internship',
    issuer: 'Evermos x Rakamin Academy (Digitalent)',
    period: 'Nov 2026 – Des 2026',
    credentialId: '351338IAPSGIE7122026',
    description:
      'Sertifikat kelulusan Project-Based Internship Backend Developer di Evermos (9 Nov – 7 Des 2026) dengan skor rata-rata 80,29 (predikat Excellent), mencakup Deployment, GitLab, dan Backend Developer Fundamentals.',
    image: pbiEvermosBackendImg,
  },
  {
    id: 'coding-camp-2026',
    title: 'Coding Camp 2026 — Full-Stack Web Developer Graduate',
    issuer: 'Dicoding Indonesia x DBS Foundation',
    period: 'Feb 2026 – Jul 2026',
    credentialId: 'CC26/GRAD/XXVI-07/CFCC288D6Y0634',
    description:
      'Sertifikat kelulusan jalur intensif Full-Stack Web Developer pada program Coding Camp 2026 powered by DBS Foundation.',
    image: codingCampGradImg,
  },
  {
    id: 'google-ai-professional',
    title: 'Google AI Professional Certificate (8 Courses)',
    issuer: 'Google Career Certificates · Coursera',
    period: 'Agu 2026',
    credentialId: '24IEOXBYXTXE',
    description:
      'Menyelesaikan 8 modul AI Fundamentals, Research, Data Analysis, Vibe Coding, App Building, hingga AI App Deployment dengan 20+ artefak proyek.',
    image: googleAiImg,
  },
  {
    id: 'bdt-ekraf-2026',
    title: 'Productivity with AI Bootcamp — Badan Ekraf Digital Talent 2026',
    issuer: 'Kementerian Ekonomi Kreatif (EKRAF) x Dicoding',
    period: 'Mei 2026',
    credentialId: 'BDT 2026',
    description:
      'Sertifikat kelulusan pelatihan Productivity with AI Bootcamp pada Program Badan Ekraf Digital Talent (BDT) 2026.',
    image: bdtEkrafImg,
  },
  {
    id: 'dicoding-fundamental-backend',
    title: 'Belajar Fundamental Back-End dengan JavaScript',
    issuer: 'Dicoding Academy',
    period: 'Mei 2026 – Mei 2029',
    credentialId: '0LZ0YJNORX65',
    description:
      'Sertifikat kompetensi kelas Belajar Fundamental Back-End dengan JavaScript mencakup RESTful API, PostgreSQL, autentikasi, dan arsitektur server.',
    image: dicodingBackendImg,
  },
  {
    id: 'dicoding-fundamental-react',
    title: 'Belajar Fundamental Aplikasi Web dengan React',
    issuer: 'Dicoding Academy',
    period: 'Apr 2026 – Apr 2029',
    credentialId: 'L4PQ9EM72PO1',
    description:
      'Sertifikat kompetensi kelas Belajar Fundamental Aplikasi Web dengan React mencakup state management, routing, hooks, dan arsitektur komponen.',
    image: dicodingReactImg,
  },
  {
    id: 'ibm-granite-code-gen',
    title: 'Code Generation and Optimization Using IBM Granite',
    issuer: 'IBM SkillsBuild',
    period: 'Agu 2025',
    credentialId: 'Credly Verified',
    description:
      'Sertifikat pencapaian IBM SkillsBuild untuk pemanfaatan AI Code Generation dan optimasi kode menggunakan model IBM Granite.',
    image: ibmGraniteImg,
  },
]
