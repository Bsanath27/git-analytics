"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="z-10 w-full max-w-5xl items-center justify-center font-mono text-sm"
      >
        <h1 className="text-4xl font-bold text-center mb-4">
          Git Analytics Dashboard
        </h1>
        <p className="text-center text-muted-foreground">
          A modern dashboard for analyzing your Git repository data
        </p>
      </motion.div>
    </main>
  );
}
