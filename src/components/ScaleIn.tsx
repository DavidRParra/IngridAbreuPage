"use client";

import { useRef, useEffect, useState, ReactNode } from "react";

interface ScaleInProps {
  children: ReactNode;
  delay?: number;
}

const ScaleIn = ({ children, delay = 0 }: ScaleInProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elemento = domRef.current;

    if (!elemento) return;

    // COMPATIBILIDAD Y ACCESIBILIDAD
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
      }
    );

    observer.observe(elemento);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={domRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`
        w-full min-w-0
        transform origin-center
        transition-[opacity,transform,scale]
        duration-500 md:duration-700 lg:duration-1000
        ease-out
        motion-reduce:transition-none
        motion-reduce:opacity-100
        motion-reduce:scale-100
        ${
          isVisible
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95 md:scale-90 lg:scale-0"
        }
      `}
    >
      {children}
    </div>
  );
};

export default ScaleIn;