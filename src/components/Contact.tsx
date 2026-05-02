import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="relative w-full bg-background px-6 py-32 sm:py-48">
      <div className="mx-auto w-full max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <h2 className="font-mono text-sm tracking-widest text-accent uppercase">
            04. What's Next?
          </h2>
          <h3 className="font-sans text-5xl font-bold tracking-tight text-white md:text-7xl mt-4">
            Get In Touch
          </h3>
          <p className="font-sans text-lg text-white/50 max-w-lg mt-4 mb-8">
            My inbox is always open. Whether you have a question, a project proposal, or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <a
            href="mailto:hello@example.com"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-accent/50 bg-accent/10 px-8 py-4 font-mono text-sm font-medium text-accent transition-all hover:bg-accent hover:text-background"
          >
            <Mail className="h-4 w-4" />
            <span>Say Hello</span>
          </a>

          <div className="mt-16 flex items-center justify-center gap-6">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 text-white/40 hover:text-accent transition-colors">
              <Github className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 text-white/40 hover:text-accent transition-colors">
              <Linkedin className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 text-white/40 hover:text-accent transition-colors">
              <Twitter className="h-6 w-6" />
              <span className="sr-only">Twitter</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
