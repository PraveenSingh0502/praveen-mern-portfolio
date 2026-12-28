import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2 } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const Projects = ({ projects = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col items-center text-center"
        >
          <span className="section-badge">
            <FolderGit2 className="h-3.5 w-3.5" />
            Featured Projects
          </span>
          <h2 className="section-heading mt-4">
            Production apps &amp; <span className="gradient-text">SaaS platforms</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Real-world enterprise portals, authentication systems, and SaaS dashboards deployed in
            production.
          </p>

          {/* Category Filter */}
          {categories.length > 2 && (
            <div className="mt-7 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                      active
                        ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200 shadow-sm shadow-cyan-500/15'
                        : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>

        {filteredProjects.length === 0 ? (
          <div className="glass-card p-12 text-center text-sm text-slate-400">
            No projects found in this category yet.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project._id || project.title}
                project={project}
                index={index}
                onSelect={setActiveProject}
              />
            ))}
          </div>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};

export default Projects;
