"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type SignalItemProps = {
  text: string;
  index?: number;
  timestamp?: string;
};

export default function SignalItem({
  text,

  timestamp,
}: SignalItemProps) {
  const ref = useRef(null);
  const isVisible = useInView(ref, {
    once: true,
    margin: "0px 0px -80px 0px", // trigger a bit before bottom edge
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
      animate={
        isVisible
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 22, filter: "blur(6px)" }
      }
      transition={{
        duration: 1.6,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.08,
      }}
      className="flex items-start gap-5 group"
      style={{ paddingBottom: "2.8rem" }}
    >
      {/* Left accent column */}
      <div
        className="flex flex-col items-center pt-1.5"
        style={{ minWidth: "24px" }}
      >
        {/* Dot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.4 }}
          animate={
            isVisible ? { opacity: 0.55, scale: 1 } : { opacity: 0, scale: 0.4 }
          }
          transition={{
            duration: 1,
            delay: 0.3,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "var(--nova-accent)",
          }}
        />
        {/* Vertical connector line */}
        <div
          className="mt-2"
          style={{
            width: "1px",
            height: "100%",
            minHeight: "40px",
            background:
              "linear-gradient(180deg, var(--nova-border) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Text block */}
      <div className="flex flex-col gap-1.5">
        {/* Timestamp / label */}
        {timestamp && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            style={{
              fontSize: "0.68rem",
              fontFamily: "var(--font-jost), sans-serif",
              fontWeight: 300,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--nova-text-dim)",
            }}
          >
            {timestamp}
          </motion.span>
        )}

        {/* Signal text */}
        <p
          style={{
            fontSize: "clamp(1.05rem, 2vw, 1.3rem)",
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontWeight: 400,
            color: "var(--nova-text)",
            lineHeight: 1.5,
            letterSpacing: "0.01em",
            maxWidth: "520px",
          }}
        >
          {text}
        </p>
      </div>
    </motion.div>
  );
}
