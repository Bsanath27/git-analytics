"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

type StepKey = "review" | "parse" | "claim" | "work" | "archive" | "integrate";

type Step = {
  key: StepKey;
  number: string;
  title: string;
  explanation: string;
  visualContent: React.ReactNode;
};

const steps: Step[] = [
  {
    key: "review",
    number: "01",
    title: "Code Review",
    explanation: "A reviewer reads code, documentation, and identifies tasks.",
    visualContent: (
      <div className="flex flex-col items-center justify-center h-full space-y-6">
        <div className="w-32 h-32 rounded-lg bg-orange-500/20 border border-orange-500/40 flex items-center justify-center">
          <svg className="w-16 h-16 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-sm text-orange-300 font-mono">Reading docs...</p>
          <p className="text-xs text-orange-200 mt-1">Identifying work items</p>
        </div>
      </div>
    ),
  },
  {
    key: "parse",
    number: "02",
    title: "Parse into Tickets",
    explanation: "MuonTickets automatically parses the review and creates structured work items.",
    visualContent: (
      <TypingTerminal 
        lines={[
          "$ mt parse-review feedback.md",
          "Analyzing review content...",
          "Found 4 distinct tasks:",
          "  • T-2314: Fix rate limiting",
          "  • T-2315: Add caching layer", 
          "  • T-2316: Update docs",
          "  • T-2317: Write tests"
        ]}
      />
    ),
  },
  {
    key: "claim",
    number: "03",
    title: "Agents Claim Tickets",
    explanation: "Agents scan the queue and claim the highest-priority tickets based on their skills.",
    visualContent: (
      <TypingTerminal
        lines={[
          "$ mt claim T-2314",
          "Scanning queue...",
          "✓ Agent-Builder claimed T-2314 (priority: high)",
          "✓ Agent-Reviewer claimed T-2316",
          "✓ Agent-Test claimed T-2317"
        ]}
      />
    ),
  },
  {
    key: "work",
    number: "04",
    title: "Agents Execute Work",
    explanation: "Assigned agents build, test, and push code to move tickets toward completion.",
    visualContent: (
      <div className="flex flex-col items-center justify-center h-full space-y-6">
        <div className="w-full max-w-md space-y-2">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-xs text-black font-semibold">✓</div>
            <span className="text-orange-300 text-sm">Parse requirements</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-xs text-black font-semibold">✓</div>
            <span className="text-orange-300 text-sm">Write & test code</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 rounded-full bg-orange-500/50 flex items-center justify-center text-xs text-orange-100">◐</div>
            <span className="text-orange-200 text-sm">Create pull request</span>
          </div>
        </div>
        <div className="text-center text-xs text-orange-200 mt-4">
          Multiple agents working in parallel on different tickets
        </div>
      </div>
    ),
  },
  {
    key: "archive",
    number: "05",
    title: "Archive Complete Work",
    explanation: "Finished tickets move to the archive—a permanent record of completed work.",
    visualContent: (
      <div className="flex flex-col items-center justify-center h-full space-y-6">
        <div className="w-40 h-32 rounded-lg bg-orange-900/20 border-2 border-orange-500/40 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="text-xs text-orange-400/50 p-1 leading-none">
                📄 T-2311<br />📄 T-2309<br />
              </div>
            ))}
          </div>
          <div className="relative text-center">
            <p className="text-orange-400 font-semibold text-lg">Archive</p>
            <p className="text-orange-300 text-xs mt-1">+1,234 tickets</p>
          </div>
        </div>
        <div className="text-center text-xs text-orange-200">
          Completed work is preserved for future reference and metrics
        </div>
      </div>
    ),
  },
  {
    key: "integrate",
    number: "06",
    title: "Integrate as Submodule",
    explanation: "Add MuonTickets to your repository as a Git submodule for automated workflows.",
    visualContent: (
      <TypingTerminal
        lines={[
          "$ git submodule add https://github.com/muonium-ai/muontickets.git",
          "Cloning into 'muontickets'...",
          "$ cd muontickets && mt init",
          "✓ MuonTickets initialized",
          "✓ Ready to process reviews and auto-generate tickets"
        ]}
      />
    ),
  },
];

function TypingTerminal({ lines }: { lines: string[] }) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);

  useEffect(() => {
    let currentLine = 0;
    let currentChar = 0;

    const typeInterval = setInterval(() => {
      if (currentLine < lines.length) {
        const line = lines[currentLine];
        if (currentChar < line.length) {
          setDisplayedLines((prev) => {
            const updated = [...prev];
            updated[currentLine] = line.substring(0, currentChar + 1);
            return updated;
          });
          currentChar++;
        } else {
          currentChar = 0;
          currentLine++;
          setDisplayedLines((prev) => [...prev, ""]);
        }
      } else {
        clearInterval(typeInterval);
      }
    }, 30);

    return () => clearInterval(typeInterval);
  }, [lines]);

  return (
    <div className="w-full max-w-md">
      <div className="bg-black/40 border border-orange-500/40 rounded-lg p-4 font-mono text-sm min-h-[200px]">
        {displayedLines.map((line, idx) => (
          <div
            key={idx}
            className={`
              ${
                idx === 0 || line.startsWith("$")
                  ? "text-orange-400"
                  : line.startsWith("✓")
                    ? "text-green-400"
                    : "text-orange-300"
              }
            `}
          >
            {line}
            {idx === displayedLines.length - 1 && line !== lines[lines.length - 1] && (
              <span className="animate-pulse">▌</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AgentFlowPlayer() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const step = steps[currentStep];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [currentStep, isPlaying]);

  const handleNext = () => {
    setCurrentStep((prev) => (prev + 1) % steps.length);
  };

  const handlePrev = () => {
    setCurrentStep((prev) => (prev - 1 + steps.length) % steps.length);
  };

  return (
    <section className="w-full space-y-6 rounded-2xl border border-orange-500/20 bg-gradient-to-b from-orange-950/15 to-black/50 p-6 shadow-xl">
      {/* Timeline Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-6 flex-1">
          {steps.map((s, idx) => (
            <div key={s.key} className="flex flex-col items-center cursor-pointer group">
              <button
                onClick={() => {
                  setCurrentStep(idx);
                  setIsPlaying(false);
                }}
                className={`
                  transition-all duration-300 mb-2
                  ${
                    idx === currentStep
                      ? "text-orange-400 scale-110"
                      : "text-orange-200/60 group-hover:text-orange-300"
                  }
                `}
              >
                <span className="text-sm font-bold">{s.number}</span>
              </button>
              <div
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${
                    idx === currentStep
                      ? "bg-orange-400 w-3 h-3"
                      : "bg-orange-500/40"
                  }
                `}
              />
              <span className="text-xs text-orange-200/50 mt-2 whitespace-nowrap group-hover:text-orange-200">
                {s.title}
              </span>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="flex-1 ml-8">
          <div className="h-1 bg-orange-500/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-orange-400 to-orange-500"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="min-h-[400px] rounded-xl border border-white/10 bg-gradient-to-b from-black/40 to-black/60 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="h-full p-12 flex flex-col items-center justify-center"
          >
            {step.visualContent}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Explanation Footer */}
      <div className="border-t border-orange-500/20 pt-4">
        <p className="text-center text-sm text-orange-100/80">
          {step.explanation}
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrev}
          className="border-orange-500/40 hover:bg-orange-500/10"
        >
          ← Previous
        </Button>
        <Button
          size="sm"
          onClick={() => setIsPlaying(!isPlaying)}
          className="bg-orange-600 hover:bg-orange-700 text-white"
        >
          {isPlaying ? "Pause" : "Play"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleNext}
          className="border-orange-500/40 hover:bg-orange-500/10"
        >
          Next →
        </Button>
      </div>

      {/* Step Indicator */}
      <div className="text-center text-xs text-orange-300/60">
        Step {currentStep + 1} of {steps.length}
      </div>
    </section>
  );
}
