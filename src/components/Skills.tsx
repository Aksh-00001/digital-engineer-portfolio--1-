import { motion } from 'motion/react';

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Framer Motion", "Three.js / WebGL"]
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs", "GraphQL"]
  },
  {
    title: "Tools & Others",
    skills: ["Git", "Docker", "Figma", "AWS", "Linux / CLI", "Vite"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="relative w-full bg-background px-6 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="font-mono text-sm tracking-widest text-accent uppercase">
            03. Technical Arsenal
          </h2>
          <h3 className="font-sans text-4xl font-bold tracking-tight text-white md:text-5xl border-b border-white/10 pb-8 mt-4">
            Skills & Tools.
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors hover:bg-white/[0.04]"
            >
              <h4 className="font-mono text-lg text-white">{category.title}</h4>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded text-sm bg-accent/5 border border-accent/20 text-accent/90 px-3 py-1.5 font-sans"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
