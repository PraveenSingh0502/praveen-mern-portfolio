import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  Terminal,
} from 'lucide-react';
import toast from 'react-hot-toast';
import TypingEffect from './TypingEffect';

const Hero = ({ profile, stats }) => {
  const name = profile?.name || 'Praveen Singh';
  const email = profile?.email || 'psinghpatel1997@gmail.com';
  const whatsapp = (profile?.whatsappNumber || '917067760463').replace(/\D/g, '');
  const linkedinUrl =
    profile?.linkedinUrl || 'https://www.linkedin.com/in/praveen-singh-6765a2239/';
  const githubUrl = profile?.githubUrl || '';
  const resumeUrl = profile?.resumeUrl || '';

  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleResumeClick = (e) => {
    if (!resumeUrl) {
      e.preventDefault();
      toast('Resume link not added yet. You can set it anytime from /admin.', {
        icon: '📄',
      });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Background decorative grid & glowing orbs */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-cyan-500/15 blur-[110px] animate-pulse-slow" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-indigo-600/15 blur-[120px] animate-pulse-slow" />

      <div className="section-container relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile?.availability || 'Open to Remote & On-site Roles'}
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              Hi, I&apos;m <span className="gradient-text">{name}</span>
            </h1>

            <div className="mt-4 flex min-h-[2.2rem] flex-wrap items-center gap-2 text-lg font-medium text-slate-300 sm:text-2xl">
              <span className="text-slate-400">I build as a</span>
              <TypingEffect words={profile?.typingRoles} />
            </div>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-400 sm:text-[17px]">
              {profile?.summary}
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-cyan-400" />
              <span>{profile?.location || 'Indore, Madhya Pradesh, India'}</span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#projects" className="btn-primary px-6 py-3">
                View Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={resumeUrl || '#'}
                target={resumeUrl ? '_blank' : undefined}
                rel={resumeUrl ? 'noopener noreferrer' : undefined}
                onClick={handleResumeClick}
                className="btn-secondary px-6 py-3"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                Download Resume
              </a>

              <a href="#contact" className="btn-secondary px-5 py-3">
                <Mail className="h-4 w-4 text-indigo-400" />
                Let&apos;s Talk
              </a>
            </div>

            {/* Socials */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-emerald-500/50 hover:text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-cyan-500/50 hover:text-cyan-300"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              <span className="ml-2 text-xs text-slate-500 font-mono">{email}</span>
            </div>
          </motion.div>

          {/* Right Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-0 lg:max-w-lg xl:max-w-xl">
              {/* Outer glow frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cyan-500/30 via-indigo-500/20 to-violet-500/30 blur-xl" />

              <div className="relative glass-card overflow-hidden p-6 sm:p-7">
                {/* Profile Avatar / Initials */}
                <div className="flex items-center gap-4">
                  {profile?.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={name}
                      className="h-20 w-20 rounded-2xl border border-cyan-500/40 object-cover shadow-lg shadow-cyan-500/15"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-violet-500/20 text-2xl font-extrabold tracking-tight text-cyan-200 shadow-inner">
                      {initials}
                    </div>
                  )}
                  <div>
                    <p className="text-lg font-bold text-white">{name}</p>
                    <p className="text-xs font-medium text-cyan-300">
                      {profile?.role || 'Full-Stack / MERN Stack Developer'}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                      <Sparkles className="h-3 w-3 text-amber-400" />
                      {profile?.yearsExperience || '3+'} Years Experience
                    </p>
                  </div>
                </div>

                {/* Decorative Code Snippet */}
                <div className="mt-6 rounded-xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs leading-relaxed">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                      developer.config.js
                    </span>
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                  </div>
                  <p className="text-slate-400">
                    <span className="text-violet-400">const</span>{' '}
                    <span className="text-cyan-300">stack</span> = {'{'}
                  </p>
                  <p className="pl-4 text-slate-300">
                    frontend: <span className="text-emerald-300">[&apos;React&apos;, &apos;Next.js&apos;, &apos;TS&apos;]</span>,
                  </p>
                  <p className="pl-4 text-slate-300">
                    backend: <span className="text-emerald-300">[&apos;Node&apos;, &apos;Express&apos;, &apos;NestJS&apos;]</span>,
                  </p>
                  <p className="pl-4 text-slate-300">
                    data: <span className="text-emerald-300">[&apos;MongoDB&apos;, &apos;Postgres&apos;, &apos;Redis&apos;]</span>,
                  </p>
                  <p className="pl-4 text-slate-300">
                    cloud: <span className="text-emerald-300">[&apos;AWS&apos;, &apos;Cloudinary&apos;, &apos;Render&apos;]</span>,
                  </p>
                  <p className="text-slate-400">{'};'}</p>
                </div>

                {/* Live Stats */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-3 text-center">
                    <p className="text-xl font-extrabold text-white">
                      {profile?.yearsExperience || '3+'}
                    </p>
                    <p className="text-[11px] text-slate-400">Years Exp</p>
                  </div>
                  <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-3 text-center">
                    <p className="text-xl font-extrabold text-cyan-300">
                      {stats.projectCount}
                    </p>
                    <p className="text-[11px] text-slate-400">Live Apps</p>
                  </div>
                  <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-3 text-center">
                    <p className="text-xl font-extrabold text-indigo-300">
                      {stats.skillCount}+
                    </p>
                    <p className="text-[11px] text-slate-400">Tech Skills</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
