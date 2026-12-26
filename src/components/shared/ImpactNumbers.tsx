"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ImpactNumbers.module.css";

const impactFigures = [
  { value: 6, label: "Research publications" },
  { value: 10, label: "Community sessions held" },
  { value: 50, label: "Schools engaged" },
  { value: 100000, label: "People engaged" },
];
const numberFormat = new Intl.NumberFormat("en-US");

export function ImpactNumbers() {
  const sectionRef = useRef<HTMLElement>(null);
  const figuresRef = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateBackground = () => {
      frame = 0;
      if (motionPreference.matches) {
        section.style.setProperty("--impact-parallax-y", "0px");
        return;
      }
      const bounds = section.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const distance = window.innerHeight / 2 - (bounds.top + bounds.height / 2);
      const offset = Math.max(-64, Math.min(64, distance * 0.12));
      section.style.setProperty("--impact-parallax-y", `${offset.toFixed(2)}px`);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateBackground);
    };
    const handleMotionChange = () => {
      cancelAnimationFrame(frame);
      updateBackground();
    };

    updateBackground();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    motionPreference.addEventListener("change", handleMotionChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionPreference.removeEventListener("change", handleMotionChange);
      section.style.removeProperty("--impact-parallax-y");
    };
  }, []);

  useEffect(() => {
    const figures = figuresRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!figures || !("IntersectionObserver" in window)) return;

    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (motionPreference.matches) {
        cancelAnimationFrame(frame);
        setProgress(1);
        return;
      }
      if (!entry.isIntersecting || entry.intersectionRatio <= 0.1) {
        cancelAnimationFrame(frame);
        started = false;
        setProgress(0);
        return;
      }
      if (entry.intersectionRatio < 0.2 || started) return;
      started = true;
      setProgress(0);
      const start = performance.now();
      const animate = (now: number) => {
        const elapsed = Math.min((now - start) / 2000, 1);
        setProgress(1 - Math.pow(1 - elapsed, 3));
        if (elapsed < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: [0, 0.1, 0.2] });
    const stopAnimation = () => {
      cancelAnimationFrame(frame);
      started = false;
      setProgress(1);
    };
    observer.observe(figures);
    motionPreference.addEventListener("change", stopAnimation);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motionPreference.removeEventListener("change", stopAnimation);
    };
  }, []);

  return (
    <section ref={sectionRef} id="our-impact" aria-labelledby="impact-title" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Our impact in numbers</p>
          <h2 id="impact-title" className="site-heading">More voices.<br />Bigger conversations.<br /><span>Lasting possibilities.</span></h2>
          <p className={styles.description}>From school communities to public policy, we bring people and ideas together to shape what comes next.</p>
        </div>
        <dl ref={figuresRef} className={styles.figures}>
          {impactFigures.map((figure, index) => (
            <div key={figure.label} className={styles.card}>
              <span className={styles.index} aria-hidden="true">0{index + 1}</span>
              <div className={styles.metric}>
                <dt>{figure.label}</dt>
                <dd>
                  <span className="sr-only">{numberFormat.format(figure.value)}+</span>
                  <span aria-hidden="true">{numberFormat.format(Math.floor(figure.value * progress))}<span className={styles.plus}>+</span></span>
                </dd>
              </div>
            </div>
          ))}
        </dl>
        <p className={styles.footer}><span aria-hidden="true" />People. Evidence. Possibility.</p>
      </div>
    </section>
  );
}
