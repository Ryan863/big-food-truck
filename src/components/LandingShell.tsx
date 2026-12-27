"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OrderProvider } from "@/context/OrderContext";
import { Navbar } from "./Navbar";
import { OrderDrawer } from "./OrderDrawer";
import { FloatingOrderDock } from "./FloatingOrderDock";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function LandingShell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((el) => {
          gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>(".reveal-card").forEach((card, idx) => {
          gsap.from(card, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            delay: (idx % 3) * 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: mainRef }
  );

  useEffect(() => {
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }
  }, []);

  return (
    <OrderProvider>
      <div ref={mainRef} className="relative min-h-screen">
        <Navbar />
        <main>{children}</main>
        <OrderDrawer />
        <FloatingOrderDock />
      </div>
    </OrderProvider>
  );
}
