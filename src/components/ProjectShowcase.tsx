import { motion } from 'motion/react';
import { ArrowUpRight, Folder, Image as ImageIcon, Github, ExternalLink } from 'lucide-react';

const featuredProjects = [
  {
    id: 1,
    title: 'IILM Campus Lost & Found Portal',
    description:
      'A centralized full-stack web app designed to streamline the recovery of misplaced items across the campus. Built for scale and simplicity.',
    tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    link: '#',
  },
  {
    id: 2,
    title: 'Real-time Code Canvas',
    description:
      'A WebGL-powered multiplayer canvas that allows engineers to draw architecture diagrams and share them live via WebSockets.',
    tech: ['Next.js', 'Socket.io', 'Canvas API'],
    link: '#',
  },
  {
    id: 3,
    title: 'Terminal E-Commerce',
    description:
      'A fully functional e-commerce storefront accessible entirely via a command-line interface directly in the browser.',
    tech: ['Vue', 'Stripe', 'Node.js'],
    link: '#',
  },
  {
    id: 4,
    title: 'AI Portfolio Architect',
    description:
      'An AI-driven platform for generating highly interactive developer portfolios directly from your GitHub repositories.',
    tech: ['React', 'OpenAI', 'Framer Motion'],
    link: '#',
  },
];

const allProjects = [
  {
    id: 5,
    year: '2024',
    title: 'Minimalist Note-Taking CLI',
    description: 'A lightning-fast command-line utility for developers to log notes and task context.',
    tech: ['Rust', 'SQLite'],
    link: '#',
  },
  {
    id: 6,
    year: '2023',
    title: 'Campus Event Tracker',
    description: 'A university events dashboard with real-time RSVPs and location tracking.',
    tech: ['MERN Stack'],
    link: '#',
  },
  {
    id: 7,
    year: '2023',
    title: 'Weather Forecast Dashboard',
    description: 'A sleek minimal weather app featuring animated dynamic backgrounds based on the weather.',
    tech: ['JavaScript', 'OpenWeather API'],
    link: '#',
  },
  {
    id: 8,
    year: '2022',
    title: 'Dev Rel Blog Theme',
    description: 'An open-source minimal blog template focusing on typography and readability.',
    tech: ['Gatsby', 'GraphQL'],
    link: '#',
  },
  {
    id: 9,
    year: '2022',
    title: 'Task Manager MVP',
    description: 'A drag-and-drop Kanban board designed for personal productivity workflows.',
    tech: ['React', 'Firebase'],
    link: '#',
  },
  {
    id: 10,
    year: '2021',
    title: 'Local Chat App',
    description: 'A simple terminal-themed local chat application using web sockets.',
    tech: ['Socket.io', 'Express'],
    link: '#',
  },
];

export default function ProjectShowcase() {
  return (
    <section id="projects" className="relative w-full bg-background px-6 py-32 sm:py-48">
      <div className="mx-auto w-full max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col gap-4"
        >
          <h2 className="font-mono text-sm tracking-widest text-accent uppercase">
            01. Selected Works
          </h2>
          <h3 className="font-sans text-4xl font-bold tracking-tight text-white md:text-6xl">
            Featured Projects.
          </h3>
          <div className="h-px w-full bg-white/10 mt-8" />
        </motion.div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors hover:bg-white/[0.04]"
              >
                {/* Website Preview Image / Placeholder */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-white/5 transition-colors duration-500 group-hover:bg-accent/5">
                  {/* Browser top bar dots */}
                  <div className="absolute left-4 top-4 flex gap-1.5 z-10">
                    <div className="h-2.5 w-2.5 rounded-full bg-white/20 transition-colors group-hover:bg-red-500/80"></div>
                    <div className="h-2.5 w-2.5 rounded-full bg-white/20 transition-colors group-hover:bg-yellow-500/80"></div>
                    <div className="h-2.5 w-2.5 rounded-full bg-white/20 transition-colors group-hover:bg-green-500/80"></div>
                  </div>
                  
                  {/* Placeholder Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20 transition-colors duration-300 group-hover:text-accent/50">
                    <ImageIcon className="mb-2 h-10 w-10 sm:h-12 sm:w-12" />
                    <span className="font-mono text-[10px] sm:text-xs tracking-widest uppercase opacity-50 group-hover:opacity-100">Website Preview</span>
                  </div>
                  
                  {/* TO ADD REAL PREVIEW: uncomment the image tag below and add your image link */}
                  {/* <img src="/images/project-preview.jpg" alt={project.title} className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-screen transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 mix-blend-normal" /> */}
                </div>

                {/* Content Box */}
                <div className="flex flex-col gap-4 p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h4 className="font-sans text-2xl font-semibold text-white transition-colors group-hover:text-accent md:text-3xl">
                      {project.title}
                    </h4>
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="group/btn flex shrink-0 items-center justify-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 font-mono text-[10px] sm:text-xs font-medium uppercase tracking-wider text-accent transition-all hover:bg-accent hover:text-background z-10 w-fit"
                    >
                       <span className="relative flex h-2 w-2">
                         <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 group-hover/btn:hidden"></span>
                         <span className="relative inline-flex h-2 w-2 rounded-full bg-accent group-hover/btn:bg-background transition-colors"></span>
                       </span>
                       Live Site
                    </a>
                  </div>
                  <p className="font-sans text-base leading-relaxed text-white/50">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-white/70 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full Project Archive Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mt-48 flex flex-col gap-12"
        >
          <div className="flex flex-col items-center text-center">
            <h3 className="font-sans text-3xl font-bold tracking-tight text-white md:text-5xl">
              Full Project Archive
            </h3>
            <p className="mt-4 font-mono text-sm text-accent">
              A comprehensive list of things I've built.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative flex h-full flex-col justify-between rounded-xl border border-white/10 bg-white/[0.01] p-6 transition-all hover:-translate-y-1 hover:bg-white/[0.04]"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <Folder className="h-8 w-8 text-white/30 transition-colors group-hover:text-accent" />
                    <div className="flex items-center gap-3 z-10">
                      <a href={project.link} target="_blank" rel="noreferrer" title="Source Code" className="text-white/30 hover:text-accent transition-colors"><Github className="h-5 w-5" /></a>
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/70 transition-colors hover:border-accent/30 hover:bg-accent/10 hover:text-accent font-medium"
                      >
                        Live <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-sans text-xl font-semibold text-white transition-colors group-hover:text-accent">
                      {project.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-white/50">
                      {project.description}
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] text-white/40">
                  <span className="text-accent/70">{project.year}</span>
                  <span className="h-1 w-1 rounded-full bg-white/20"></span>
                  {project.tech.map((t, i) => (
                    <span key={t} className="flex items-center gap-3">
                      {t}
                      {i !== project.tech.length - 1 && (
                        <span className="h-1 w-1 rounded-full bg-white/20"></span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
