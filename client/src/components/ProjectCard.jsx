import { motion } from 'framer-motion';
import { ExternalLink, Eye, Github, Globe, Star } from 'lucide-react';

const GRADIENTS = [
  'from-cyan-600/30 via-blue-600/20 to-indigo-700/30',
  'from-indigo-600/30 via-violet-600/20 to-fuchsia-700/25',
  'from-emerald-600/25 via-teal-600/20 to-cyan-700/30',
  'from-violet-600/30 via-purple-600/20 to-cyan-700/25',
  'from-sky-600/30 via-indigo-600/20 to-purple-700/30',
];

const ProjectCard = ({ project, index = 0, onSelect }) => {
  const gradient = GRADIENTS[index % GRADIENTS.length];
  const hostname = (() => {
    try {
      return project.liveUrl ? new URL(project.liveUrl).hostname : '';
    } catch {
      return '';
    }
  })();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="group glass-card-hover flex h-full flex-col overflow-hidden"
    >
      {/* Thumbnail / Stylized Fallback */}
      <div
        onClick={() => onSelect?.(project)}
        className="relative aspect-[16/10] cursor-pointer overflow-hidden border-b border-slate-800/80 bg-slate-950"
      >
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${gradient} p-5`}
          >
            {/* Mock browser bar */}
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-950/60 px-3 py-1.5 backdrop-blur-sm">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="flex items-center gap-1 truncate pl-3 font-mono text-[10px] text-slate-300">
                <Globe className="h-2.5 w-2.5 shrink-0 text-cyan-400" />
                {hostname || 'live-app.dev'}
              </span>
            </div>

            <div className="my-auto pt-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-300/90">
                {project.category || 'Production App'}
              </p>
              <p className="mt-1 line-clamp-2 text-lg font-bold tracking-tight text-white">
                {project.title}
              </p>
            </div>

            <div className="flex gap-1.5 opacity-60">
              <span className="h-1.5 w-10 rounded-full bg-cyan-400/70" />
              <span className="h-1.5 w-6 rounded-full bg-indigo-400/70" />
              <span className="h-1.5 w-14 rounded-full bg-white/30" />
            </div>
          </div>
        )}

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              Featured
            </span>
          )}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-900/90 px-4 py-2 text-xs font-semibold text-cyan-200 shadow-lg">
            <Eye className="h-3.5 w-3.5" />
            Inspect Details
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
            {project.title}
          </h3>
        </div>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        {project.techStack?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-700/70 bg-slate-800/50 px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 5 && (
              <span className="rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-500">
                +{project.techStack.length - 5}
              </span>
            )}
          </div>
        )}

        {/* Links */}
        <div className="mt-auto flex items-center gap-3 border-t border-slate-800/80 pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 py-2 text-xs"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary py-2 px-3.5 text-xs"
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
          )}
          {!project.liveUrl && !project.githubUrl && (
            <button
              type="button"
              onClick={() => onSelect?.(project)}
              className="btn-secondary flex-1 py-2 text-xs"
            >
              <Eye className="h-3.5 w-3.5" />
              View Details
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
