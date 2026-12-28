import { motion } from 'framer-motion';
import { Briefcase, Layers, Rocket, ShieldCheck, User } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Scalable SaaS Architecture',
    desc: 'Building clean, modular React/Next.js frontends and enterprise admin dashboards from Figma to production.',
    color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    icon: ShieldCheck,
    title: 'Secure APIs & RBAC',
    desc: 'Designing RESTful APIs in Node.js, Express, and NestJS with hardened JWT authentication and role-based access.',
    color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    icon: Rocket,
    title: 'Performance & Cloud Ready',
    desc: 'Experienced with MongoDB, PostgreSQL, Prisma ORM, Redis caching, AWS, Cloudinary, and CI/CD pipelines.',
    color: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  },
];

const About = ({ profile }) => {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <span className="section-badge">
            <User className="h-3.5 w-3.5" />
            About Me
          </span>
          <h2 className="section-heading mt-4">
            Engineering reliable, <span className="gradient-text">user-focused</span> software
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-card flex flex-col justify-between p-7 sm:p-8 lg:col-span-7"
          >
            <div>
              <h3 className="text-xl font-bold text-white">
                Turning complex product requirements into polished web applications
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {profile?.summary}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Based in <span className="text-slate-200">{profile?.location || 'Indore, Madhya Pradesh, India'}</span>, I focus on crafting fast, maintainable codebases across the full stack—from pixel-accurate component systems and state management on the frontend to resilient databases, authentication flows, and cloud deployments on the backend.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">Experience</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {profile?.yearsExperience || '3+'} Years
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">Primary Stack</p>
                <p className="mt-1 text-sm font-semibold text-cyan-300">MERN &amp; Next.js</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs uppercase tracking-wider text-slate-500">Availability</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300">
                  <Briefcase className="h-3.5 w-3.5" />
                  Remote / On-site
                </p>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-card-hover flex items-start gap-4 p-5"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${item.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{item.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
