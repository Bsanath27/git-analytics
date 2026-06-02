"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", href: "#overview" },
  { label: "Architecture", href: "#architecture" },
  { label: "Agent Flow", href: "#agent-flow" },
  { label: "Metrics", href: "#metrics" },
  { label: "Timeline", href: "#timeline" },
];

function scrollToSection(href: string) {
  const id = href.replace("#", "");
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <nav
        className={cn(
          "border-b transition-all duration-300",
          isScrolled
            ? "border-orange-500/10 bg-black/70 backdrop-blur-xl shadow-lg shadow-orange-500/10"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => scrollToSection("#overview")}
            className="text-left"
          >
            <div className="text-sm font-medium uppercase tracking-[0.3em] text-orange-300">
              MuonTickets
            </div>
            <div className="text-xs text-muted-foreground">Unpacked</div>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                className="text-sm text-muted-foreground hover:text-orange-100"
                onClick={() => scrollToSection(item.href)}
              >
                {item.label}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="border-white/10 bg-white/5 text-white hover:bg-orange-500/10 md:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            <span className="sr-only">
              {mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            </span>
            <span className="flex flex-col gap-1">
              <span className={cn("h-0.5 w-4 rounded-full bg-current transition-all", mobileOpen && "translate-y-1.5 rotate-45")} />
              <span className={cn("h-0.5 w-4 rounded-full bg-current transition-all", mobileOpen && "opacity-0")} />
              <span className={cn("h-0.5 w-4 rounded-full bg-current transition-all", mobileOpen && "-translate-y-1.5 -rotate-45")} />
            </span>
          </Button>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-orange-500/10 bg-black/90 px-4 py-3 backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-2">
                {navItems.map((item) => (
                  <Button
                    key={item.href}
                    variant="ghost"
                    className="justify-start text-white/80 hover:bg-orange-500/10 hover:text-orange-100"
                    onClick={() => {
                      scrollToSection(item.href);
                      setMobileOpen(false);
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </header>
  );
}
