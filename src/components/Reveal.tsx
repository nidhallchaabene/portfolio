"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";

/** Becomes true the first time the element scrolls into view. */
export function useInView<T extends Element>(threshold: number) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

const revealClass = (className: string, inView: boolean) =>
  `${className} reveal${inView ? " in" : ""}`.trim();

/** A div that fades in when you scroll to it. */
export function Reveal({ className = "", ...props }: Omit<ComponentProps<"div">, "ref">) {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);
  return <div ref={ref} className={revealClass(className, inView)} {...props} />;
}

/** The same effect for a card that is itself a link. */
export function RevealLink({ className = "", ...props }: Omit<ComponentProps<"a">, "ref">) {
  const { ref, inView } = useInView<HTMLAnchorElement>(0.1);
  return <a ref={ref} className={revealClass(className, inView)} {...props} />;
}
