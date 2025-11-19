'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Github, Linkedin, Mail, Download } from 'lucide-react';

const RESUME_FILE = 'https://drive.google.com/file/d/1yoBPvVLuKoUufUQGTMEQII2fHKsyWaOL/view?usp=sharing';

const DATA = {
  name: 'Sabrina Mostafa',
  role: 'Competitive Programmer • Frontend Developer • Full-Stack Enthusiast',
  email: 'sabrinamostafa9900@gmail.com',
  phone: '+880 1824585153',
  location: 'Chattogram, Bangladesh',
  linkedin: 'https://linkedin.com/in/sabrina-mostafa-389114207',
  github: 'https://github.com/sabrina-mostafa',
  summary:
    "Competitive Programmer & Frontend Developer experienced in Next.js, TypeScript, Tailwind, Shadcn, Redux Toolkit & Framer Motion. I build visually rich, high-performance web apps and love problem solving and DSA.",
  education: {
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'International Islamic University Chittagong',
    period: '2020 — 2025',
    cgpa: '3.44 / 4.00',
  },
  experience: [
    {
      role: 'Frontend Developer Intern',
      company: 'RentYard Inc. (Remote)',
      period: 'Jul 2025 — Oct 2025',
      bullets: [
        'Built responsive dashboards with Next.js, TypeScript & TanStack Query.',
        'Created reusable UI components using Shadcn + Tailwind.',
        'Integrated real-time API data for better UX performance.',
      ],
    },
  ],
  projects: [
    {
      title: 'SkillSync — Smart Skill Tracker',
      desc: 'A beautifully animated skill tracker built with React, Redux Toolkit, Tailwind & Framer Motion.',
      tech: ['React', 'Redux Toolkit', 'Tailwind', 'Framer Motion'],
      live: 'https://skill-sync-da8i.vercel.app/',
      github: 'https://github.com/sabrina-mostafa/PROJECT_Skill-Sync',
    },
    {
      title: 'Medical Clinic Website',
      desc: 'Full-stack appointment & review system (HTML/CSS front-end, PHP & MySQL backend).',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      live: 'https://sabrina-mostafa.github.io/PROJECT_Medical-Clinic-Website/',
      github: 'https://github.com/sabrina-mostafa/PROJECT_Medical-Clinic-Website',
    },
    {
      title: 'Social Media App',
      desc: 'Django-based social app with chat and admin tools.',
      tech: ['Python', 'Django'],
      github: 'https://github.com/sabrina-mostafa/PROJECT_Social-Media-App',
    },
  ],
  judgesSummary:
    'Solved 860+ problems across Codeforces, CodeChef, AtCoder, UVA, LightOJ, SPOJ & LeetCode. Participated in 100+ contests.',
  honors: [
    '4th — IIUC POWERPUFF GIRLS Programming Contest 2022',
    '7th — IIUC Intra University Female Programming Contest Autumn 2021',
  ],
};

function ThemeToggle({ theme, setTheme }: { theme: string; setTheme: (t: string) => void }) {
  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label="Toggle theme"
      className="p-2 rounded-xl bg-white/40 dark:bg-black/30 border border-white/20 dark:border-gray-700 shadow-sm hover:scale-105 transition-transform"
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

/* small helper: 3D hover effect wrapper */
function TiltCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ rotateX: -4, rotateY: 6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 180, damping: 12 }}
      className="transform-gpu will-change-transform"
    >
      {children}
    </motion.div>
  );
}

export default function Page() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // load theme from localStorage or prefers-color-scheme
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
      if (saved) setTheme(saved);
      else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(prefersDark ? 'dark' : 'light');
      }
    } catch (e) {
      // ignore in SSR
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    try {
      localStorage.setItem('theme', theme);
    } catch {}
  }, [theme]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 dark:from-black dark:via-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 transition-colors duration-700">
      {/* Decorative gradient blobs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.22 }}
        transition={{ duration: 1 }}
        className="pointer-events-none fixed -left-40 -top-40 w-96 h-96 rounded-full bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 blur-3xl mix-blend-screen"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.18 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="pointer-events-none fixed -right-36 -bottom-36 w-80 h-80 rounded-full bg-gradient-to-tr from-blue-400 via-indigo-500 to-purple-500 blur-3xl mix-blend-screen"
      />

      {/* Navbar */}
      <nav className="sticky top-6 z-40 max-w-6xl mx-auto px-6 py-3 rounded-2xl backdrop-blur bg-white/50 dark:bg-black/40 border border-white/30 dark:border-gray-700 shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold shadow">SM</div>
          <div>
            <div className="text-sm opacity-80">{DATA.location}</div>
            <div className="font-semibold">{DATA.name}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a href={DATA.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:scale-110 transition">
            <Github />
          </a>
          <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:scale-110 transition">
            <Linkedin />
          </a>
          <a href={`mailto:${DATA.email}`} className="p-2 rounded-lg hover:scale-110 transition">
            <Mail />
          </a>

          <ThemeToggle theme={theme} setTheme={(t) => setTheme(t as 'light' | 'dark')} />
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* HERO */}
        <section className="grid md:grid-cols-2 items-center gap-8">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-300 dark:to-purple-400"
            >
              {DATA.name}
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 text-xl opacity-80">
              {DATA.role}
            </motion.p>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-6 text-sm md:text-base max-w-xl leading-relaxed opacity-85">
              {DATA.summary}
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 flex flex-wrap gap-4">
              <a
                href={RESUME_FILE}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:scale-105 transition-transform"
              >
                <Download size={16} /> Download Resume
              </a>

              <a
                href={DATA.projects[0].live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border dark:border-gray-700 bg-white/60 dark:bg-white/5 hover:backdrop-blur transition"
              >
                View Live Project
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-8">
              <div className="text-xs uppercase tracking-wide opacity-75">Online Judges</div>
              <div className="mt-2 text-sm opacity-80">{DATA.judgesSummary}</div>
            </motion.div>
          </div>

          {/* Fancy profile card / contact */}
          <TiltCard>
            <motion.aside
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="p-6 rounded-3xl bg-white/40 dark:bg-black/40 border border-white/30 dark:border-gray-700 shadow-xl backdrop-blur"
            >
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-xl">SM</div>
                <div>
                  <div className="font-semibold text-lg">{DATA.name}</div>
                  <div className="text-sm opacity-80">{DATA.role}</div>
                  <div className="mt-2 text-sm opacity-75">{DATA.location}</div>
                </div>
              </div>

              <div className="mt-4 text-sm">
                <div className="flex items-center gap-2"><Mail size={16} /> <span>{DATA.email}</span></div>
                <div className="flex items-center gap-2 mt-2"><span className="opacity-70">Phone:</span> <span>{DATA.phone}</span></div>
              </div>

              <div className="mt-6 flex gap-3">
                <a href={DATA.github} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg border hover:scale-105 transition">GitHub</a>
                <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg border hover:scale-105 transition">LinkedIn</a>
              </div>

              <div className="mt-6 text-xs opacity-80">
                <div className="font-medium">Honors</div>
                <ul className="list-disc list-inside mt-2">
                  {DATA.honors.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </motion.aside>
          </TiltCard>
        </section>

        {/* Projects */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {DATA.projects.map((p) => (
              <TiltCard key={p.title}>
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 180 }}
                  className="p-6 rounded-3xl bg-white/50 dark:bg-black/30 border border-white/20 dark:border-gray-700 shadow-2xl backdrop-blur"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{p.title}</h3>
                      <p className="mt-2 text-sm opacity-80">{p.desc}</p>
                    </div>
                    <div className="text-xs opacity-60">{p.tech.join(' • ')}</div>
                  </div>

                  <div className="mt-4 flex gap-3">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:scale-105 transition">
                        Live
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-lg border text-sm hover:scale-105 transition">
                        Source
                      </a>
                    )}
                  </div>
                </motion.article>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-6">Experience</h2>

          <div className="space-y-6">
            {DATA.experience.map((ex) => (
              <motion.div
                key={ex.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-3xl bg-white/40 dark:bg-black/30 border border-white/20 dark:border-gray-700 shadow-lg backdrop-blur"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold text-lg">{ex.role}</div>
                    <div className="text-sm opacity-80">{ex.company}</div>
                  </div>
                  <div className="text-sm opacity-70">{ex.period}</div>
                </div>

                <ul className="mt-4 list-disc list-inside">
                  {ex.bullets.map((b) => (
                    <li key={b} className="opacity-85">{b}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education & Footer */}
        <section className="mt-20 grid md:grid-cols-2 gap-8 mb-20">
          <motion.div className="p-6 rounded-3xl bg-white/40 dark:bg-black/30 border border-white/20 dark:border-gray-700 shadow-lg backdrop-blur">
            <h3 className="text-xl font-semibold">Education</h3>
            <div className="mt-4">
              <div className="font-medium">{DATA.education.degree}</div>
              <div className="text-sm opacity-75">{DATA.education.institution} • {DATA.education.period}</div>
              <div className="text-xs opacity-60 mt-1">CGPA: {DATA.education.cgpa}</div>
            </div>
          </motion.div>

          <motion.div className="p-6 rounded-3xl bg-white/40 dark:bg-black/30 border border-white/20 dark:border-gray-700 shadow-lg backdrop-blur">
            <h3 className="text-xl font-semibold">Contact</h3>
            <div className="mt-4 text-sm">
              <div className="flex items-center gap-2"><Mail size={16} /> <span>{DATA.email}</span></div>
              <div className="mt-2"><span className="opacity-70">Phone:</span> {DATA.phone}</div>
              <div className="mt-4"><a href={DATA.github} target="_blank" rel="noreferrer" className="underline">GitHub</a> • <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="underline">LinkedIn</a></div>
            </div>

            <div className="mt-6 text-xs opacity-75">
              <div>Want updates or a custom portfolio? Contact me via email.</div>
            </div>
          </motion.div>
        </section>

        <footer className="text-center text-sm opacity-80 pb-20">
          <div>Made with ❤️ by {DATA.name} • <a href={RESUME_FILE} download className="underline">Download Resume</a></div>
        </footer>
      </div>
    </main>
  );
}
