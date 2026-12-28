import { ArrowRight, Briefcase, Cpu, FolderGit2, Mail, Star } from 'lucide-react';

const DashboardOverview = ({ projects, messages, experiences, skills, profile, onNavigate }) => {
  const featuredCount = projects.filter((p) => p.featured).length;
  const unreadCount = messages.filter((m) => !m.read).length;

  const cards = [
    {
      label: 'Total Projects',
      value: projects.length,
      sub: `${featuredCount} featured`,
      icon: FolderGit2,
      accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      tab: 'projects',
    },
    {
      label: 'Contact Messages',
      value: messages.length,
      sub: unreadCount > 0 ? `${unreadCount} unread` : 'All caught up',
      icon: Mail,
      accent:
        unreadCount > 0
          ? 'text-rose-400 bg-rose-500/10 border-rose-500/20'
          : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      tab: 'messages',
    },
    {
      label: 'Experience Entries',
      value: experiences.length,
      sub: 'Timeline roles',
      icon: Briefcase,
      accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
      tab: 'experience',
    },
    {
      label: 'Technical Skills',
      value: skills.length,
      sub: '4 categories',
      icon: Cpu,
      accent: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
      tab: 'skills',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.tab)}
              className="glass-card-hover flex flex-col justify-between p-5 text-left"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{card.label}</span>
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${card.accent}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-extrabold text-white">{card.value}</p>
                <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Two Column Overview */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Messages */}
        <div className="glass-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Recent Messages</h2>
            <button
              type="button"
              onClick={() => onNavigate('messages')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
            >
              View All
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {messages.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No contact form messages yet.
            </p>
          ) : (
            <div className="space-y-3">
              {messages.slice(0, 4).map((msg) => (
                <div
                  key={msg._id}
                  className="rounded-xl border border-slate-800 bg-slate-950/50 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-sm font-semibold text-white">
                      {!msg.read && <span className="h-2 w-2 rounded-full bg-cyan-400" />}
                      {msg.name}
                    </p>
                    <span className="text-[11px] text-slate-500">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs font-medium text-cyan-300">{msg.subject}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Status / Featured Projects */}
        <div className="glass-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Quick Setup Check</h2>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Edit Profile
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
              <span className="text-slate-300">Resume PDF Link</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  profile?.resumeUrl
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-amber-500/15 text-amber-300'
                }`}
              >
                {profile?.resumeUrl ? 'Configured' : 'Missing'}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
              <span className="text-slate-300">Profile Photo (Cloudinary)</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  profile?.avatarUrl
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {profile?.avatarUrl ? 'Uploaded' : 'Using Initials'}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
              <span className="text-slate-300">GitHub Profile Link</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  profile?.githubUrl
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {profile?.githubUrl ? 'Configured' : 'Optional'}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Star className="h-3.5 w-3.5 text-amber-400" />
                Projects with Thumbnails
              </span>
              <span className="text-xs font-semibold text-cyan-300">
                {projects.filter((p) => p.imageUrl).length} / {projects.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
