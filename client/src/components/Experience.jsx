import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';

const Experience = ({ experiences = [] }) => {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-14 text-center"
        >
          <span className="section-badge">
            <Briefcase className="h-3.5 w-3.5" />
            Work Experience
          </span>
          <h2 className="section-heading mt-4">
            My professional <span className="gradient-text">journey</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Delivering production web apps, enterprise dashboards, and scalable APIs across fast-paced
            software teams.
          </p>
        </motion.div>

        <div className="relative mx-auto w-full max-w-6xl">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-cyan-500/70 via-indigo-500/40 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={exp._id || `${exp.company}-${index}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="relative grid md:grid-cols-2 md:gap-8"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-4 top-6 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 md:left-1/2 ${
                      exp.current
                        ? 'border-cyan-300 bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.85)]'
                        : 'border-indigo-400 bg-[#060911]'
                    }`}
                  />

                  <div
                    className={`pl-11 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:pr-2' : 'md:col-start-2 md:pl-2'
                    }`}
                  >
                    <div className="glass-card-hover p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                          <Calendar className="h-3 w-3" />
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-lg font-bold text-white">{exp.role}</h3>
                      <p className="mt-0.5 text-sm font-semibold text-indigo-300">
                        {exp.company}
                      </p>

                      {exp.location && (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </p>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {exp.description}
                      </p>

                      {exp.highlights?.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                          {exp.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-400 sm:text-[13px]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400/90" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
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

export default Experience;
