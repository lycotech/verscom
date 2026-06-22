"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

// Register ScrollTrigger once
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  stagger?: number;
}

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.8,
  direction = "up",
  distance = 40,
  stagger = 0,
}: FadeInProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const element = containerRef.current;
      
      // Calculate starting position based on direction
      let x = 0;
      let y = 0;
      
      if (direction === "up") y = distance;
      else if (direction === "down") y = -distance;
      else if (direction === "left") x = distance;
      else if (direction === "right") x = -distance;

      // Ensure element starts invisible before GSAP runs
      gsap.set(element, { autoAlpha: 0, x, y });

      // Animate in when scrolled into view
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: "top 85%", // Trigger when the top of the element hits 85% down the viewport
          toggleActions: "play none none none", // Play once
        },
        autoAlpha: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease: "power2.out",
        stagger: stagger > 0 ? stagger : undefined,
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={cn("visibility-hidden", className)}>
      {children}
    </div>
  );
}
