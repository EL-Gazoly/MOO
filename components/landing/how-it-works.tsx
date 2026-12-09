"use client";

import { motion } from "framer-motion";

const steps = [
  { n: "1", title: "Get your cow", body: "Sign up in seconds. We hand you an anonymous cow persona. Your real identity never reaches other users." },
  { n: "2", title: "Moo freely", body: "Post up to 280 characters, like what makes you smile, follow cows you enjoy. No counts, no comparison." },
  { n: "3", title: "Watch the reveal", body: "When the countdown ends, all likes and followers are unveiled. Then a brand-new season begins." },
];

export function HowItWorks() {
  return (
    <section id="how" className="container scroll-mt-20 py-16">
      <h2 className="mb-12 text-center text-5xl sm:text-6xl">How it works</h2>
      <div className="relative grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <motion.div
            key={step.n}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.12, type: "spring", stiffness: 110, damping: 18 }}
            className="relative rounded-3xl border bg-card p-7 shadow-sm"
          >
            <span className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary font-display text-3xl text-primary-foreground shadow-pop">
              {step.n}
            </span>
            <h3 className="mb-2 text-3xl">{step.title}</h3>
            <p className="text-muted-foreground">{step.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
