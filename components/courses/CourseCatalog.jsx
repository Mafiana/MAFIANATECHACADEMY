"use client";
import { useMemo, useState, useEffect, useRef } from "react";
import CourseCard from "./CourseCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function CourseCatalog({ courses, categories, levels }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [level, setLevel] = useState("All");
  const [sort, setSort] = useState("featured");
  const gridRef = useRef(null);

  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    let out = courses.filter(
      (c) =>
        (cat === "All" || c.category === cat) &&
        (level === "All" || c.level === level) &&
        (!n || [c.name, c.short, c.category, ...c.skills].join(" ").toLowerCase().includes(n))
    );
    if (sort === "short") out = [...out].sort((a, b) => a.weeks - b.weeks);
    if (sort === "price") out = [...out].sort((a, b) => a.online - b.online);
    return out;
  }, [courses, q, cat, level, sort]);

  // Scroll-triggered staggered entrance
  useEffect(() => {
    if (!gridRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = gridRef.current.querySelectorAll(".cc");

    // Kill previous triggers when filters change
    ScrollTrigger.getAll().forEach((t) => {
      if (t.trigger?.closest?.(".cc-grid") === gridRef.current) t.kill();
    });

    gsap.fromTo(
      cards,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        clearProps: "all",
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger?.closest?.(".cc-grid") === gridRef.current) t.kill();
      });
    };
  }, [list]);

  return (
    <>
      <div className="cat-tools">
        <div className="cat-search-wrap">
          <span className="cat-search-icon">
            <SearchIcon />
          </span>
          <input
            type="search"
            className="cat-search"
            placeholder="What do you want to learn? Try Excel, SQL or logo design"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search courses"
          />
        </div>
        <div className="cat-row">
          <div className="bl-chips" role="group" aria-label="Filter by subject">
            {["All", ...categories].map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="cat-selects">
            <label>
              <span className="m">Level</span>
              <select value={level} onChange={(e) => setLevel(e.target.value)}>
                <option>All</option>
                {levels.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="m">Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="short">Shortest first</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      <p className="m cat-count" aria-live="polite">
        {list.length} course{list.length === 1 ? "" : "s"}
      </p>

      {!list.length && (
        <p className="m">No course matches that. Try a different word or clear the filters.</p>
      )}

      <div className="cc-grid" ref={gridRef}>
        {list.map((c) => (
          <CourseCard key={c.slug} course={c} />
        ))}
      </div>
    </>
  );
}