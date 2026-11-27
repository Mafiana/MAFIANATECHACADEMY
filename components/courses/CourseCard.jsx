"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { naira } from "../../lib/courses";
import gsap from "gsap";

const PRICE_KEY = "maf_show_prices";

export default function CourseCard({ course: c }) {
  const [showPrice, setShowPrice] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    try {
      setShowPrice(localStorage.getItem(PRICE_KEY) === "1");
    } catch {}
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const xTo = gsap.quickTo(card, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(card, "y", { duration: 0.45, ease: "power3" });
    const rotXTo = gsap.quickTo(card, "rotationX", { duration: 0.45, ease: "power3" });
    const rotYTo = gsap.quickTo(card, "rotationY", { duration: 0.45, ease: "power3" });

    const onMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Magnetic pull
      const moveX = (x - centerX) * 0.12;
      const moveY = (y - centerY) * 0.12;

      // 3D tilt
      const rotateY = ((x - centerX) / centerX) * 11;
      const rotateX = ((centerY - y) / centerY) * 9;

      xTo(moveX);
      yTo(moveY);
      rotXTo(rotateX);
      rotYTo(rotateY);

      // Shine position
      card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      rotXTo(0);
      rotYTo(0);
    };

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);

    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <article
      ref={cardRef}
      className="cc cc-3d"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="cc-shine" aria-hidden="true" />
      <Link href={`/courses/${c.slug}`} className="cc-img" aria-label={c.name} tabIndex={-1}>
        <img
          src={c.image}
          alt=""
          width="800"
          height="500"
          loading="lazy"
        />
        <span className="cc-cat">{c.category}</span>
      </Link>
      <div className="cc-body">
        <div className="cc-brand">MAF Tech Academy</div>
        <h3>
          <Link href={`/courses/${c.slug}`}>{c.name}</Link>
        </h3>
        <p className="m cc-skills">{c.short}</p>
        <ul className="cc-facts" aria-label="Course facts">
          <li>{c.level}</li>
          <li>{c.weeks} weeks</li>
          <li>Certificate</li>
        </ul>
        <div className="cc-foot">
          {showPrice ? (
            <div>
              <span className="m">From</span> <b>{naira(c.online)}</b>{" "}
              <span className="m">online</span>
            </div>
          ) : (
            <div />
          )}
          <Link className="btn ghost sm" href={`/courses/${c.slug}`}>
            View course
          </Link>
        </div>
      </div>
    </article>
  );
}