"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

const SLIDES = ["/hero/1.jpg", "/hero/2.jpg", "/hero/3.jpg", "/hero/4.jpg"];
const EVERY = 5500;

export default function HeroSlider({ children }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), EVERY);
    return () => clearInterval(t);
  }, [i]);

  return (
    <header className="hero2" id="top">
      {/* 3D Layer */}
      <Hero3D />

      <div className="hero2-slides" aria-hidden="true">
        {SLIDES.map((src, k) => (
          <img
            key={src}
            src={src}
            alt=""
            className={"hero2-slide" + (k === i ? " on" : "")}
            fetchPriority={k === 0 ? "high" : "low"}
          />
        ))}
      </div>
      <div className="hero2-shade" aria-hidden="true" />
      <div className="hero2-content">{children}</div>
      <div className="hero2-dots" role="tablist" aria-label="Hero images">
        {SLIDES.map((_, k) => (
          <button
            key={k}
            role="tab"
            aria-selected={k === i}
            aria-label={`Show image ${k + 1}`}
            className={k === i ? "on" : ""}
            onClick={() => setI(k)}
          />
        ))}
      </div>
    </header>
  );
}