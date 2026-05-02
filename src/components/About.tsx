import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="relative w-full bg-background px-6 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4"
        >
          <h2 className="font-mono text-sm tracking-widest text-accent uppercase">
            02. About Me
          </h2>
          <div className="h-px w-full bg-white/10 mt-4 mb-8" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
            <div className="flex flex-col gap-6 text-white/70 font-sans text-lg font-light leading-relaxed">
              <p>
                Hello! I'm a developer who enjoys building things that live on the internet. 
                My interest in web development started back in 2012 when I decided to try editing 
                custom Tumblr themes — turns out hacking together HTML & CSS taught me a lot about the web!
              </p>
              <p>
                Fast-forward to today, and I've had the privilege of building software for an advertising agency, 
                a start-up, a huge corporation, and a student-led design studio. My main focus these days 
                is building scalable engineering solutions and accessible, inclusive digital experiences.
              </p>
              <p>
                When I'm not at the computer, I'm usually exploring new tech paradigms, contributing to open-source, or gaming.
              </p>
            </div>
            
            <div className="relative flex items-center justify-center">
               <div className="absolute inset-0 bg-accent/5 rounded-2xl border border-accent/20" />
               <p className="font-mono text-sm text-accent max-w-xs text-center border-l-2 border-accent p-8 bg-background/50 backdrop-blur-sm z-10">
                 "I build things for the web, focusing on minimalist design, robust engineering, and seamless interactions."
               </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
