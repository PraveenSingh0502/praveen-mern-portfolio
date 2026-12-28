import { Link } from 'react-router-dom';
import { Code2, Github, Heart, Linkedin, Mail, MessageCircle } from 'lucide-react';

const Footer = ({ profile }) => {
  const name = profile?.name || 'Praveen Singh';
  const email = profile?.email || 'psinghpatel1997@gmail.com';
  const whatsapp = (profile?.whatsappNumber || '917067760463').replace(/\D/g, '');
  const linkedinUrl =
    profile?.linkedinUrl || 'https://www.linkedin.com/in/praveen-singh-6765a2239/';
  const githubUrl = profile?.githubUrl || '';
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#05080f] py-10">
      <div className="section-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <a href="#top" className="inline-flex items-center gap-2 text-sm font-bold text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 text-white">
              <Code2 className="h-4 w-4" />
            </span>
            {name}
          </a>
          <p className="flex items-center gap-1 text-xs text-slate-500">
            © {year} Crafted with <Heart className="h-3 w-3 fill-rose-500 text-rose-500" /> using
            the MERN Stack.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          <Link
            to="/admin"
            className="ml-2 rounded-lg border border-slate-800 px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-slate-600 hover:text-white"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
