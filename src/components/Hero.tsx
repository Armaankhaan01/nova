'use client';

import { motion, Variants } from 'framer-motion';

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    filter: 'blur(8px)',
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.8,
      delay: i * 0.38,
      ease: [0.42, 0, 0.58, 1] as const,
    },
  }),
};


export default function Hero() {
  return (
    <section
      className="relative flex flex-col items-center justify-center w-full"
      style={{ minHeight: '100vh', paddingTop: '6rem' }}
    >
      {/* Decorative thin line above title */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 0.3, scaleX: 1 }}
        transition={{ duration: 2, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="mb-10"
        style={{
          width: '40px',
          height: '1px',
          background: 'var(--nova-accent)',
          transformOrigin: 'center',
        }}
      />

      {/* Title */}
      <motion.h1
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center"
        style={{
          fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
          fontFamily: 'var(--font-cormorant), Georgia, serif',
          fontWeight: 300,
          letterSpacing: '0.18em',
          color: 'var(--nova-text)',
          lineHeight: 1.1,
          textTransform: 'uppercase',
        }}
      >
        NOVA
      </motion.h1>

      {/* Tagline */}
      <motion.p
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center mt-8"
        style={{
          fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
          fontFamily: 'var(--font-cormorant), Georgia, serif',
          fontWeight: 300,
          color: 'var(--nova-text-mid)',
          letterSpacing: '0.12em',
          maxWidth: '480px',
        }}
      >
        Your Digital Life, Reduced to Signals
      </motion.p>

      {/* One-liner */}
      <motion.p
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center mt-6"
        style={{
          fontSize: 'clamp(0.72rem, 1.1vw, 0.82rem)',
          fontFamily: 'var(--font-jost), sans-serif',
          fontWeight: 300,
          color: 'var(--nova-text-dim)',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
        }}
      >
        Less data · More meaning
      </motion.p>

      {/* Subtle scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.22 }}
        transition={{ duration: 2, delay: 2.2 }}
        className="absolute bottom-10 left-1/2"
        style={{ transform: 'translateX(-50%)' }}
      >
        <div
          style={{
            width: '1px',
            height: '48px',
            background: 'linear-gradient(180deg, var(--nova-accent) 0%, transparent 100%)',
          }}
        />
      </motion.div>
    </section>
  );
}
