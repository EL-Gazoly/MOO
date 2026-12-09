"use client";

import { motion } from "framer-motion";
import { EyeOff, Ghost, Heart, PartyPopper, Sprout, Zap } from "lucide-react";

const features = [
  { icon: Ghost, title: "Anonymous by default", body: "No usernames, no profile pics. You're handed a random cow persona like “Sleepy Heifer of Clover Hill”." },
  { icon: EyeOff, title: "Counts are hidden for real", body: "Likes and followers are masked by the server, not the UI. There's nothing to peek at in the network tab." },
  { icon: Heart, title: "Like & follow freely", body: "Express yourself without the pressure of numbers. Nobody can see how popular you are, including you." },
  { icon: PartyPopper, title: "One big reveal", body: "When Reveal Week arrives every count flips public at once, and the Hall of Fame crowns the herd's favourites." },
  { icon: Sprout, title: "A fresh start each year", body: "New season, clean pasture. Last year's champions stay in the Hall of Fame while everyone starts equal." },
  { icon: Zap, title: "Live and snappy", body: "Posts, likes and follows sync in real time across every device through Convex." },
];

export function Features() {
  return (
    <section id="features" className="container scroll-mt-20 py-16">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-5xl sm:text-6xl">Features</h2>
        <p className="mt-3 text-muted-foreground sm:text-lg">Everything you love about social media, minus the part that stresses you out.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, body }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: (i % 3) * 0.08, type: "spring", stiffness: 110, damping: 18 }}
            whileHover={{ y: -6 }}
            className="group rounded-3xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-soft"
          >
            <span className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-secondary transition-transform group-hover:rotate-6">
              <Icon className="size-6" />
            </span>
            <h3 className="mb-2 text-2xl">{title}</h3>
            <p className="text-muted-foreground">{body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
