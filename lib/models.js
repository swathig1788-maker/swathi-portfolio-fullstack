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
  tagline: { type: String, default: 'Aspiring Chartered Accountant (CA) | Future ACCA Member' },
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
  tagline: 'Aspiring Chartered Accountant (CA) | Future ACCA Member',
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
      title: 'About Me',
      summary: 'Enthusiastic B.Com student and future CA & ACCA member.',
      details: 'My name is Swathi G. I am an enthusiastic and ambitious Bachelor of Commerce (B.Com) student at PSGR Krishnammal College for Women.\n\nI have a strong interest in accounting, finance, business management and professional development.\n\nI believe that continuous learning, dedication, discipline and practical knowledge are essential for professional success.\n\nI enjoy exploring innovative ideas, working collaboratively with others and accepting new challenges that support my growth.\n\nMy objective is to build a successful career in accounting and finance while maintaining professional ethics, responsibility and lifelong learning.',
      icon: '🎓',
      order: 1
    },
    {
      id: 'education',
      number: '02',
      title: 'Education & Career Objective',
      summary: 'First-year B.Com | Expected Graduation: 2029.',
      details: 'Bachelor of Commerce (B.Com)\nCollege: PSGR Krishnammal College for Women\nCurrent Year: First Year\nStatus: Currently Pursuing\nExpected Graduation: 2029\n\nCareer Objective: To become a qualified Chartered Accountant and ACCA member with expertise in accounting, auditing, taxation and financial management.\n\n• Gain strong theoretical and practical knowledge in accounting and finance.\n• Develop professional skills through certifications and training.\n• Maintain integrity, accuracy and ethical standards.\n• Improve communication, analytical and decision-making abilities.\n• Contribute meaningfully to organisations through responsible financial practices.',
      icon: '📚',
      order: 2
    },
    {
      id: 'technical-skills',
      number: '03',
      title: 'Technical Skills',
      summary: 'MS PowerPoint, Canva, Tally & AI Tools.',
      details: 'MS PowerPoint: Creating presentations, organising information and presenting academic topics effectively.\n\nCanva: Designing creative posters, presentations and visual materials for academic and extracurricular activities.\n\nTally: Knowledge of accounting software and computerised accounting through professional training.\n\nAI Tools: Exploring AI tools to support learning, research, creativity and productivity.',
      icon: '💻',
      order: 3
    },
    {
      id: 'training',
      number: '04',
      title: 'Professional Training & Certification',
      summary: 'Tally Professional Training Programme – Completed.',
      details: 'Tally Professional Training Programme\nStatus: Successfully Completed\nCertification: Certificate Received\n\nThis training helped me become familiar with computerised accounting and understand the importance of accounting software in modern business operations.\n\nIt also encouraged me to develop practical knowledge alongside my academic studies.',
      icon: '📜',
      order: 4
    },
    {
      id: 'leadership',
      number: '05',
      title: 'Leadership Experience',
      summary: 'Yoga Club Leader – PSGR Krishnammal College for Women.',
      details: 'As a Yoga Club Leader, I coordinate club activities and encourage students to participate actively in programmes and competitions.\n\n• Activity Coordination: Supporting the smooth conduct of programmes.\n• Student Participation: Motivating students to join yoga competitions and activities.\n• Communication: Sharing announcements and important updates with members.\n• Student Support: Answering queries and providing relevant information.\n\nThis role builds my organisational skills, teamwork, communication and responsibility.',
      icon: '🤝',
      order: 5
    },
    {
      id: 'skill-bridge',
      number: '06',
      title: 'Project: Skill Bridge',
      summary: 'Youth Unemployment & Skill Gap – business idea project.',
      details: 'This business idea project addresses youth unemployment and the gap between education and industry-required skills.\n\nKey areas:\n• Understanding youth unemployment challenges.\n• Identifying the skill gap among young people.\n• Exploring skill-development and employment opportunities.\n• Developing an innovative business model.\n• Planning marketing strategies and financial sustainability.\n• Creating awareness about industry-relevant skills.\n\nObjective: To connect young people with skill-development opportunities and improve their employability.',
      icon: '🌉',
      order: 6
    },
    {
      id: 'achievements',
      number: '07',
      title: 'Achievements & Activities',
      summary: 'Competitions, seminars, sports, cultural events & certificates.',
      details: '• Poster-Making Competitions: Exploring creative ideas through visual design.\n• Business Idea Competitions: Developing innovative business concepts and understanding real business challenges.\n• Seminars: Improving subject knowledge and presentation skills.\n• Sports and Cultural Events: Building teamwork, discipline and participation.\n• Certificates and Awards: A record of participation, learning and recognition.',
      icon: '🏆',
      order: 7
    },
    {
      id: 'strengths',
      number: '08',
      title: 'Strengths, Languages & Vision',
      summary: 'Leadership, teamwork, creativity & three languages.',
      details: 'Personal Strengths:\n• Leadership: Taking responsibility and guiding group activities.\n• Teamwork: Working together towards common goals.\n• Creativity: Exploring new ideas and solutions.\n• Quick Learning: Adapting to new tasks.\n• Self-Confidence: Facing challenges with a positive attitude.\n\nLanguages Known: English (Intermediate Communication), Tamil, Hindi.\n\nVision: To become a knowledgeable, responsible and successful finance professional with CA and ACCA qualifications.',
      icon: '⭐',
      order: 8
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
