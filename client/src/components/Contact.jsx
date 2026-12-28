import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../api/api';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

const Contact = ({ profile }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  const email = profile?.email || 'psinghpatel1997@gmail.com';
  const phone = profile?.phone || '+91 70677-60463';
  const whatsapp = (profile?.whatsappNumber || '917067760463').replace(/\D/g, '');
  const linkedinUrl =
    profile?.linkedinUrl || 'https://www.linkedin.com/in/praveen-singh-6765a2239/';
  const location = profile?.location || 'Indore, Madhya Pradesh, India';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      toast.error('Please fill in all fields before sending.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post('/messages', form);
      toast.success(data.message || 'Message sent successfully!');
      setForm(INITIAL_FORM);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to send message. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <span className="section-badge">
            <Mail className="h-3.5 w-3.5" />
            Get In Touch
          </span>
          <h2 className="section-heading mt-4">
            Let&apos;s build something <span className="gradient-text">impactful</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Have a role, SaaS idea, or collaboration in mind? Send a message and it will go straight
            to my inbox.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <div className="glass-card p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white">Contact Information</h3>
              <p className="mt-2 text-sm text-slate-400">
                Available for full-time opportunities, freelance full-stack projects, and remote
                consulting.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${email}`}
                  className="group flex items-center gap-4 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5 transition-all hover:border-cyan-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Email</p>
                    <p className="truncate text-sm font-medium text-slate-200 group-hover:text-cyan-300">
                      {email}
                    </p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5 transition-all hover:border-emerald-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Phone / WhatsApp</p>
                    <p className="truncate text-sm font-medium text-slate-200 group-hover:text-emerald-300">
                      {phone}
                    </p>
                  </div>
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5 transition-all hover:border-indigo-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">LinkedIn</p>
                    <p className="truncate text-sm font-medium text-slate-200 group-hover:text-indigo-300">
                      Connect on LinkedIn
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Location</p>
                    <p className="text-sm font-medium text-slate-200">{location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2.5 text-xs text-emerald-300">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                Typically replies within 24 hours.
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="input-dark"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    required
                    className="input-dark"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Full-Stack Developer Opportunity / Project Inquiry"
                  required
                  className="input-dark"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project timeline, or idea..."
                  required
                  className="input-dark resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary mt-6 w-full py-3 sm:w-auto sm:px-8"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
