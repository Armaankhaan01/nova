"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Footer() {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin: "0px 0px -20px 0px" });

  return (
    <footer
      ref={ref}
      className="w-full"
      style={{ paddingTop: "4rem", paddingBottom: "3.5rem" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex flex-col items-center gap-3"
      >
        {/* Thin separator */}
        <div
          style={{
            width: "24px",
            height: "1px",
            background: "var(--nova-border)",
            marginBottom: "0.75rem",
          }}
        />

        <p
          style={{
            fontSize: "0.68rem",
            fontFamily: "var(--font-jost), sans-serif",
            fontWeight: 300,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "var(--nova-text-dim)",
            opacity: 0.7,
          }}
        >
          Still watching
        </p>

        <p
          style={{
            fontSize: "0.6rem",
            fontFamily: "var(--font-jost), sans-serif",
            fontWeight: 300,
            letterSpacing: "0.18em",
            color: "var(--nova-text-dim)",
            opacity: 0.35,
            marginTop: "0.5rem",
          }}
        >
          © 2026 NOVA
        </p>
      </motion.div>
    </footer>
  );
}
