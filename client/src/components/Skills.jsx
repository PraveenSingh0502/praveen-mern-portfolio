import { motion } from 'framer-motion';
import {
  Atom,
  Bot,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Component,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  GitCommitHorizontal,
  Github,
  Globe,
  HardDrive,
  Image,
  KeyRound,
  Layers,
  Layout,
  Lock,
  Palette,
  Rocket,
  Route,
  Send,
  Server,
  Shield,
  Sparkles,
  Table2,
  Terminal,
  Webhook,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/fallbackData';

const ICON_MAP = {
  Atom,
  Bot,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Component,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  GitCommitHorizontal,
  Github,
  Globe,
  HardDrive,
  Image,
  KeyRound,
  Layers,
  Layout,
  Lock,
  Palette,
  Rocket,
  Route,
  Send,
  Server,
  Shield,
  Sparkles,
  Table2,
  Terminal,
  Webhook,
  Wind,
  Workflow,
  Zap,
};

const CATEGORY_META = {
  Frontend: {
    icon: Layout,
    accent: 'text-cyan-400',
    badge: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300',
    ring: 'hover:border-cyan-500/40',
  },
  Backend: {
    icon: Server,
    accent: 'text-indigo-400',
    badge: 'bg-indigo-500/10 border-indigo-500/25 text-indigo-300',
    ring: 'hover:border-indigo-500/40',
  },
  'Databases & Caching': {
    icon: Database,
    accent: 'text-emerald-400',
    badge: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300',
    ring: 'hover:border-emerald-500/40',
  },
  'Cloud, DevOps & Tools': {
    icon: Cloud,
    accent: 'text-violet-400',
    badge: 'bg-violet-500/10 border-violet-500/25 text-violet-300',
    ring: 'hover:border-violet-500/40',
  },
};

const Skills = ({ skills = [] }) => {
  const grouped = SKILL_CATEGORIES.map((category) => ({
    category,
    items: skills.filter((skill) => skill.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <span className="section-badge">
            <Cpu className="h-3.5 w-3.5" />
            Technical Skills
          </span>
          <h2 className="section-heading mt-4">
            Modern stack built for <span className="gradient-text">scale &amp; speed</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Categorized tools, frameworks, and platforms I use daily to architect production web
            applications.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {grouped.map((group, idx) => {
            const meta = CATEGORY_META[group.category] || {
              icon: Code2,
              accent: 'text-cyan-400',
              badge: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300',
              ring: 'hover:border-cyan-500/40',
            };
            const CategoryIcon = meta.icon;

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`glass-card p-6 transition-all duration-300 sm:p-7 ${meta.ring}`}
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${meta.badge}`}
                    >
                      <CategoryIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{group.category}</h3>
                      <p className="text-xs text-slate-500">
                        {group.items.length} technologies
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => {
                    const SkillIcon = ICON_MAP[skill.icon] || Code2;
                    return (
                      <div
                        key={skill._id || skill.name}
                        className="group inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-slate-950/60 px-3.5 py-2 text-xs font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-600 hover:bg-slate-800/70 hover:text-white sm:text-[13px]"
                      >
                        <SkillIcon className={`h-3.5 w-3.5 ${meta.accent} transition-transform group-hover:scale-110`} />
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
