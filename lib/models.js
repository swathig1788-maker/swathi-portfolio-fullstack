const mongoose = require('mongoose');

const CardSchema = new mongoose.Schema({
  id: { type: String, required: true },
  number: { type: String, default: '01' },
  title: { type: String, required: true },
  summary: { type: String, required: true },
  details: { type: String, required: true },
  icon: { type: String, default: '✦' },
  order: { type: Number, default: 0 }
}, { _id: false });

const CertificateSchema = new mongoose.Schema({
  title: { type: String, required: true },
  issuer: { type: String, default: '' },
  date: { type: String, default: '' },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  category: { type: String, default: 'Certificate' }
}, { timestamps: true });

const SiteConfigSchema = new mongoose.Schema({
  key: { type: String, unique: true, default: 'main' },
  name: { type: String, default: 'SWATHI G.' },
  tagline: { type: String, default: 'Aspiring Chartered Accountant (CA) | Future ACCA Member | Full Stack Development Enthusiast' },
  subheadline: { type: String, default: 'Building Knowledge. Developing Skills. Creating a Professional Future.' },
  motto: { type: String, default: '“Dream with ambition, learn with dedication and achieve with determination.” — Swathi G.' },
  profilePhoto: { type: String, default: '' },
  contact: {
    email: { type: String, default: 'swathi.g1788@gmail.com' },
    phone: { type: String, default: '6281164961' },
    whatsapp: { type: String, default: '916281164961' },
    linkedin: { type: String, default: 'https://www.linkedin.com/in/swathig2008' },
    github: { type: String, default: 'https://github.com/swathig1788-maker' }
  },
  cards: { type: [CardSchema], default: [] },
  certificates: { type: [CertificateSchema], default: [] }
}, { timestamps: true });

const SiteConfig = mongoose.models.SiteConfig || mongoose.model('SiteConfig', SiteConfigSchema);

const DEFAULT_SEED = {
  key: 'main',
  name: 'SWATHI G.',
  tagline: 'Aspiring Chartered Accountant (CA) | Future ACCA Member | Full Stack Development Enthusiast',
  subheadline: 'Building Knowledge. Developing Skills. Creating a Professional Future.',
  motto: '“Dream with ambition, learn with dedication and achieve with determination.” — Swathi G.',
  profilePhoto: '',
  contact: {
    email: 'swathi.g1788@gmail.com',
    phone: '6281164961',
    whatsapp: '916281164961',
    linkedin: 'https://www.linkedin.com/in/swathig2008',
    github: 'https://github.com/swathig1788-maker'
  },
  cards: [
    {
      id: 'about',
      number: '01',
      title: 'About & Education',
      summary: 'First-year B.Com student at PSGR Krishnammal College for Women.',
      details: 'Passionate about accounting, finance, business management, and technology. Aspiring CA & ACCA member. Expected Graduation: 2029. Combining commerce foundations with Full Stack Development.',
      icon: '🎓',
      order: 1
    },
    {
      id: 'vision',
      number: '02',
      title: 'Career Objective & Vision',
      summary: 'Bridging Financial Integrity with Digital Innovation.',
      details: 'Goals include qualifying as a CA & ACCA member, mastering auditing/taxation, building Full Stack expertise, upholding ethical standards, and creating tech-driven business solutions.',
      icon: '🧭',
      order: 2
    },
    {
      id: 'skill-bridge',
      number: '03',
      title: 'Featured Project: Skill Bridge',
      summary: 'Tackling Youth Unemployment & the Industry Skill Gap.',
      details: 'Business idea project focusing on connecting youth with skill-development opportunities, planning marketing strategies, ensuring financial sustainability, and raising awareness about industry-relevant skills.',
      icon: '🌉',
      order: 3
    },
    {
      id: 'tech-stack',
      number: '04',
      title: 'Technical Stack (Full Stack)',
      summary: 'Frontend, Backend, DevTools & Cloud Deployment.',
      details: 'Frontend: HTML, CSS, JavaScript\nBackend & DB: MongoDB, Rust (exploring systems programming)\nTools: GitHub (version control)\nHosting: Vercel, Render',
      icon: '💻',
      order: 4
    },
    {
      id: 'tools-cert',
      number: '05',
      title: 'Tools & Certification',
      summary: 'Tally Certified + Creative & AI Productivity.',
      details: 'Successfully completed the Tally Professional Training Programme (Certificate Received). Proficient in MS PowerPoint, Canva (posters & visuals), and AI Tools for research and productivity.',
      icon: '📜',
      order: 5
    },
    {
      id: 'leadership',
      number: '06',
      title: 'Leadership Experience',
      summary: 'Yoga Club Leader – PSGR Krishnammal College for Women.',
      details: 'Coordinating club activities, motivating students to participate in competitions, sharing updates, addressing member queries, and building strong teamwork, communication, and organizational skills.',
      icon: '🤝',
      order: 6
    },
    {
      id: 'achievements',
      number: '07',
      title: 'Achievements, Strengths & Languages',
      summary: 'Competitions, Core Strengths & Multilingual Communication.',
      details: 'Participation: Poster-making competitions, Business idea competitions, Seminars, Sports & cultural events.\nStrengths: Leadership, Teamwork, Creativity, Quick Learning, Self-Confidence.\nLanguages: English (Intermediate), Tamil, Hindi.',
      icon: '🏆',
      order: 7
    }
  ],
  certificates: [
    {
      title: 'Tally Professional Training Programme',
      issuer: 'Authorized Training Centre',
      date: '2026',
      category: 'Certification',
      description: 'Successfully completed comprehensive training in Tally accounting software, covering financial statements, GST, and business accounting workflows.',
      imageUrl: 'https://placehold.co/800x520/0c1c34/c7a45a?text=Tally+Certificate+Placeholder'
    }
  ]
};

module.exports = { SiteConfig, DEFAULT_SEED };
