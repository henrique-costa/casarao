"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useMenu } from "@/hooks/useMenuStore";
import { MENU_SECTIONS } from "@/lib/constants";
import { SocialIcons } from "@/components/ui/SocialIcons";

export function MenuOverlay() {
  const { isOpen, close } = useMenu();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] overflow-y-auto"
          style={{ backgroundColor: "#4f1006" }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div className="flex min-h-screen flex-col px-8 py-8 md:px-16">
            {/* Header */}
            <div className="flex items-center justify-between">
              <Image
                src="/logo.png"
                alt="Antiquário"
                width={64}
                height={84}
                className="h-16 w-auto"
              />
              <button
                onClick={close}
                aria-label="Fechar menu de navegação"
                className="p-2 text-light transition-colors hover:text-gold"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Navigation */}
            <nav className="mt-16 flex-1" aria-label="Menu principal">
              <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
                {MENU_SECTIONS.map((section, sectionIdx) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.2 + sectionIdx * 0.05,
                      duration: 0.4,
                    }}
                  >
                    <h3 className="mb-4 font-serif text-lg font-semibold text-gold">
                      {section.title}
                    </h3>
                    <ul className="space-y-3">
                      {section.links.map((link, linkIdx) => (
                        <motion.li
                          key={link.label}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay:
                              0.3 + sectionIdx * 0.05 + linkIdx * 0.05,
                            duration: 0.3,
                          }}
                        >
                          <a
                            href={link.href}
                            onClick={close}
                            className="text-lg text-light-muted transition-colors duration-300 hover:text-light"
                          >
                            {link.label}
                          </a>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </nav>

            {/* Footer */}
            <div className="mt-16 flex items-center justify-between border-t border-light/10 pt-8">
              <SocialIcons />
              <button
                onClick={close}
                aria-label="Fechar menu"
                className="text-sm text-light-muted transition-colors hover:text-light"
              >
                Fechar
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
