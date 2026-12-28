import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      unique: true,
      default: 'primary',
    },
    name: {
      type: String,
      required: true,
      trim: true,
      default: 'Praveen Singh',
    },
    role: {
      type: String,
      required: true,
      trim: true,
      default: 'Full-Stack / MERN Stack Software Developer',
    },
    yearsExperience: {
      type: String,
      trim: true,
      default: '3+',
    },
    typingRoles: {
      type: [String],
      default: [
        'MERN Stack Developer',
        'Full-Stack Software Engineer',
        'React & Next.js Specialist',
        'SaaS & API Architect',
      ],
    },
    location: {
      type: String,
      trim: true,
      default: 'Indore, Madhya Pradesh, India',
    },
    availability: {
      type: String,
      trim: true,
      default: 'Open to Remote & On-site Roles',
    },
    email: {
      type: String,
      trim: true,
      default: 'psinghpatel1997@gmail.com',
    },
    phone: {
      type: String,
      trim: true,
      default: '+91 70677-60463',
    },
    whatsappNumber: {
      type: String,
      trim: true,
      default: '917067760463',
    },
    linkedinUrl: {
      type: String,
      trim: true,
      default: 'https://www.linkedin.com/in/praveen-singh-6765a2239/',
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
    },
    summary: {
      type: String,
      trim: true,
      default:
        'Results-driven Full Stack Developer with 3+ years of experience designing, developing, and deploying scalable, responsive web applications and SaaS platforms.',
    },
    resumeUrl: {
      type: String,
      trim: true,
      default: '',
    },
    avatarUrl: {
      type: String,
      trim: true,
      default: '',
    },
    avatarPublicId: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
