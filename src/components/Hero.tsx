import { motion } from 'motion/react';
import { ChevronDown, User } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center px-6">
      <div className="z-10 flex w-full max-w-5xl flex-col items-start gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-4 pr-5 font-mono text-xs tracking-wide text-white/70 backdrop-blur-md w-fit">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
            </span>
            Available for new projects
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center gap-8 lg:gap-16 w-full mt-2">
            <h1 className="font-sans text-5xl font-bold tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[130px] lg:leading-[0.95]">
              Developer & <br />
              <span className="text-accent/90">Digital Engineer.</span>
            </h1>

            {/* Profile Photo Placeholder */}
            <div className="group relative flex h-32 w-32 md:h-40 md:w-40 lg:h-56 lg:w-56 shrink-0 items-center justify-center overflow-hidden rounded-3xl rotate-3 border border-dashed border-white/20 bg-white/5 transition-all hover:rotate-0 hover:border-accent hover:bg-accent/5">
              {/* TO ADD YOUR PHOTO: Replace this <User /> icon with an <img> tag like: <img src="/your-photo.jpg" alt="Me" className="h-full w-full object-cover" /> */}
              <User className="h-10 w-10 md:h-12 md:w-12 lg:h-20 lg:w-20 text-white/20 transition-colors group-hover:text-accent/50" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                <span className="font-mono text-[10px] lg:text-xs uppercase tracking-widest text-accent text-center px-2">Your Photo Here</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="max-w-2xl font-sans text-lg font-light leading-relaxed text-white/50 sm:text-xl md:text-2xl"
        >
          Building minimal, gamified, and scalable web experiences. I bridge the
          gap between design and complex engineering logic.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 flex w-full max-w-5xl items-end justify-between px-6 lg:px-0"
      >
        <div className="font-mono text-xs font-medium uppercase tracking-widest text-white/30 hidden sm:block">
          Scroll to explore &darr;
        </div>

        <div className="flex animate-pulse items-center gap-2 font-mono text-xs text-accent">
          <kbd className="rounded border border-accent/30 bg-accent/10 px-2 py-0.5 font-sans">CMD</kbd>
          <span>+</span>
          <kbd className="rounded border border-accent/30 bg-accent/10 px-2 py-0.5 font-sans">K</kbd>
          <span className="ml-2 hidden sm:inline">to initialize terminal</span>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex h-12 w-8 items-end justify-center rounded-full border border-white/20 pb-2 sm:hidden"
        >
          <ChevronDown className="h-4 w-4 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
