import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useState } from 'react';

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 w-full z-40 flex justify-center pt-6 px-6 mix-blend-difference"
    >
      <nav className="flex items-center gap-2 sm:gap-6 rounded-full border border-white/20 bg-black/50 px-4 sm:px-6 py-3 backdrop-blur-md">
        {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
          <button
            key={item}
            onClick={() => scrollTo(item.toLowerCase())}
            className="font-mono text-[10px] sm:text-xs font-medium uppercase tracking-widest text-white/70 transition-colors hover:text-accent"
          >
            {item}
          </button>
        ))}
      </nav>
    </motion.header>
  );
}
