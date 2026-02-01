"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SignalItem from "@/components/SignalItem";

/* ─── Signal data ─── */
const signals = [
  {
    text: "Your focus peaked at 11:20 AM",
    timestamp: "Today · Morning",
  },
  {
    text: "Context switching increased this week",
    timestamp: "This week · Pattern",
  },
  {
    text: "Deep work windows are shrinking",
    timestamp: "Trend · 14 days",
  },
  {
    text: "You read most before noon",
    timestamp: "Habit · Consistent",
  },
  {
    text: "Evenings are becoming quieter",
    timestamp: "This month · Shift",
  },
  {
    text: "Your longest uninterrupted stretch was 47 minutes",
    timestamp: "Today · Record",
  },
];

export default function Signals() {
  const headingRef = useRef(null);
  const headingVisible = useInView(headingRef, {
    once: true,
    margin: "0px 0px -60px 0px",
  });

  return (
    <section
      className="w-full"
      style={{ paddingTop: "8rem", paddingBottom: "10rem" }}
    >
      <div className="max-w-2xl mx-auto px-6 sm:px-10">
        {/* ── Section label ── */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 16 }}
          animate={
            headingVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
          }
          transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-16"
        >
          {/* Thin rule */}
          <div
            style={{
              width: "32px",
              height: "1px",
              background: "var(--nova-accent)",
              opacity: 0.4,
              marginBottom: "1.5rem",
            }}
          />
          <h2
            style={{
              fontSize: "clamp(0.7rem, 1vw, 0.78rem)",
              fontFamily: "var(--font-jost), sans-serif",
              fontWeight: 300,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--nova-text-dim)",
            }}
          >
            Your Signals
          </h2>
        </motion.div>

        {/* ── Signal list ── */}
        <div>
          {signals.map((signal, i) => (
            <SignalItem
              key={i}
              index={i}
              text={signal.text}
              timestamp={signal.timestamp}
            />
          ))}
        </div>

        {/* ── Closing line ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.4 }}
          className="mt-12 pt-10"
          style={{ borderTop: "1px solid var(--nova-border)" }}
        >
          <p
            style={{
              fontSize: "0.78rem",
              fontFamily: "var(--font-jost), sans-serif",
              fontWeight: 300,
              letterSpacing: "0.2em",
              color: "var(--nova-text-dim)",
              textTransform: "uppercase",
            }}
          >
            Signals over noise
          </p>
        </motion.div>
      </div>
    </section>
  );
}
