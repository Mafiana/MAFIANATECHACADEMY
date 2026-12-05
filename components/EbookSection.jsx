"use client";
import { useState, useMemo } from "react";

const PER_PAGE = 8;

export default function EbookSection({ ebooks = [] }) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [openSummary, setOpenSummary] = useState(null);

  const list = useMemo(() => {
    const filtered = ebooks.filter(
      (e) =>
        !q.trim() ||
        (e.title + " " + e.author + " " + e.category + " " + e.description)
          .toLowerCase()
          .includes(q.trim().toLowerCase())
    );
    return filtered;
  }, [ebooks, q]);

  const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PER_PAGE;
  const pageItems = list.slice(start, start + PER_PAGE);

  if (!ebooks.length) return null;

  function goTo(p) {
    setPage(Math.max(1, Math.min(p, totalPages)));
  }

  function toggleSummary(id) {
    setOpenSummary((prev) => (prev === id ? null : id));
  }

  return (
    <section id="ebooks">
      <h2>Ebooks & Resources</h2>
      <p className="sub">
        Free and paid learning materials from the academy. Download or request access.
      </p>

      {ebooks.length > 4 && (
        <div className="shop-search" style={{ marginBottom: 8, marginTop: 16 }}>
          <input
            type="search"
            className="bl-search"
            placeholder="Search ebooks…"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            aria-label="Search ebooks"
          />
        </div>
      )}

      <div className="ebook-grid">
        {pageItems.map((book) => (
          <article className="ebook-card" key={book.id}>
            <div className="ebook-cover-wrap">
              {book.featured && <span className="ebook-feat">★ Featured</span>}
              {book.cover ? (
                <img
                  src={book.cover}
                  alt={book.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const fb = e.currentTarget.nextElementSibling;
                    if (fb) fb.style.display = "flex";
                  }}
                />
              ) : null}
              <div
                className="ebook-cover-fallback"
                style={{ display: book.cover ? "none" : "flex" }}
              >
                <span className="eb-badge">{book.category || "Ebook"}</span>
                <span className="eb-title">{book.title}</span>
                {book.author && <span className="eb-author">{book.author}</span>}
              </div>
            </div>

            <div className="ebook-meta">
              {book.category && <span className="ebook-cat">{book.category}</span>}
              <h3>{book.title}</h3>
              {book.author && <p className="ebook-author">by {book.author}</p>}

              <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="btn ghost sm"
                  onClick={() => toggleSummary(book.id)}
                >
                  {openSummary === book.id ? "Hide Summary" : "Summary"}
                </button>

                <a
                  className="btn sm ebook-dl"
                  href={book.file}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download
                </a>
              </div>

              {openSummary === book.id && (
                <p className="ebook-desc" style={{ marginTop: 12, fontSize: 14, lineHeight: 1.55 }}>
                  {book.description || "No summary available yet."}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      {!list.length && (
        <p className="m" style={{ marginTop: 20 }}>
          No ebooks match your search.
        </p>
      )}

      {list.length > PER_PAGE && (
        <div
          style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 24,
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            className="btn ghost sm"
            disabled={safePage <= 1}
            onClick={() => goTo(safePage - 1)}
          >
            ← Prev
          </button>
          <span className="m">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            className="btn ghost sm"
            disabled={safePage >= totalPages}
            onClick={() => goTo(safePage + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </section>
  );
}