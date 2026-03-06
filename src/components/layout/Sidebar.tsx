"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useMenu } from "@/hooks/useMenuStore";

export function Sidebar() {
  const { toggle } = useMenu();
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    function handleScroll() {
      const currentY = window.scrollY;
      setHidden(currentY > lastScrollY.current && currentY > 80);
      lastScrollY.current = currentY;
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="fixed left-0 top-0 z-50 hidden h-screen w-20 flex-col items-center justify-between border-r border-light/10 py-8 backdrop-blur-sm lg:flex"
        style={{ backgroundColor: "rgba(79, 16, 6, 0.9)" }}
        aria-label="Barra lateral de navegação"
      >
        <button
          onClick={toggle}
          aria-label="Abrir menu de navegação"
          className="group flex flex-col items-center gap-1.5 p-2"
        >
          <span className="block h-0.5 w-6 bg-light transition-colors group-hover:bg-gold" />
          <span className="block h-0.5 w-6 bg-light transition-colors group-hover:bg-gold" />
          <span className="block h-0.5 w-6 bg-light transition-colors group-hover:bg-gold" />
        </button>

        <Image
          src="/logo.png"
          alt="Antiquário"
          width={60}
          height={78}
          className="opacity-90"
        />

        <div className="h-6" />
      </aside>

      {/* Mobile TopBar */}
      <header
        className={`fixed left-0 top-0 z-50 flex w-full items-center justify-between px-6 py-4 backdrop-blur-sm transition-transform duration-300 lg:hidden ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
        aria-label="Barra de navegação mobile"
        style={{ backgroundColor: "rgba(79, 16, 6, 0.95)" }}
      >
        <Image
          src="/logo.png"
          alt="Antiquário"
          width={48}
          height={64}
          className="h-14 w-auto"
        />
        <button
          onClick={toggle}
          aria-label="Abrir menu de navegação"
          className="group flex flex-col items-center gap-1.5 p-2"
        >
          <span className="block h-0.5 w-6 bg-light transition-colors group-hover:bg-gold" />
          <span className="block h-0.5 w-6 bg-light transition-colors group-hover:bg-gold" />
          <span className="block h-0.5 w-6 bg-light transition-colors group-hover:bg-gold" />
        </button>
      </header>
    </>
  );
}
