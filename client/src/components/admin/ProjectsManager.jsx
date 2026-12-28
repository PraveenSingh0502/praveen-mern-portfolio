import { useState } from 'react';
import { ExternalLink, Github, Image, Pencil, Plus, Star, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../api/api';
import ProjectFormModal from './ProjectFormModal';

const ProjectsManager = ({ projects, onRefresh }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const openCreate = () => {
    setEditingProject(null);
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditingProject(project);
    setModalOpen(true);
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete "${project.title}"? Its Cloudinary image will also be removed.`)) {
      return;
    }

    setDeletingId(project._id);
    try {
      await api.delete(`/projects/${project._id}`);
      toast.success('Project deleted.');
      onRefresh();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to delete project.'));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">Manage Projects</h2>
          <p className="text-xs text-slate-400">
            Upload thumbnails to Cloudinary and keep your live showcase up to date.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="glass-card p-12 text-center text-sm text-slate-400">
          No projects yet. Click &ldquo;Add Project&rdquo; to create your first entry.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project._id} className="glass-card flex flex-col overflow-hidden">
              <div className="relative h-40 w-full bg-slate-950">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-slate-600">
                    <Image className="h-7 w-7" />
                    <span className="text-xs">No thumbnail uploaded</span>
                  </div>
                )}
                {project.featured && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-950/85 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    Featured
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                  {project.category || 'Full-Stack'}
                </p>
                <h3 className="mt-1 text-base font-bold text-white">{project.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-400">
                  {project.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack?.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-800/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-800 pt-4">
                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300"
                        title="Open Live URL"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300"
                        title="Open GitHub URL"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === project._id}
                      onClick={() => handleDelete(project)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ProjectFormModal
        isOpen={modalOpen}
        project={editingProject}
        onClose={() => setModalOpen(false)}
        onSaved={onRefresh}
      />
    </div>
  );
};

export default ProjectsManager;
