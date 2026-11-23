"use client";

import { useEffect, useState } from "react";
import { createClient } from "../../lib/supabase/client";
import { accessSummary } from "../../lib/access";
import { prettyDate } from "../../lib/dates";

function waUrl(text) {
  const n = process.env.NEXT_PUBLIC_WHATSAPP;
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : "";
}

export default function AccessNotice() {
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const s = createClient();
        const {
          data: { user },
        } = await s.auth.getUser();
        if (!user || cancelled) return;

        const { data: p } = await s
          .from("profiles")
          .select("role,full_name,access_until,access_status")
          .eq("id", user.id)
          .maybeSingle();

        if (!p || p.role !== "student" || cancelled) return;

        const acc = accessSummary(p);
        if (!acc?.soon || cancelled) return;

        const when =
          acc.left === 0
            ? "today"
            : acc.left === 1
              ? "tomorrow"
              : `in ${acc.left} days`;

        const contact = waUrl(
          `Hello MAF Tech Academy, I am ${p.full_name || "a student"}. I want to renew my Access PIN.`
        );

        setNotice({ when, until: acc.until, left: acc.left, contact });
      } catch {
        // never break the page
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!notice) return null;

  return (
    <div
      className={"adm-msg " + (notice.left <= 1 ? "bad" : "warn")}
      role="status"
    >
      <b>🔔 Your access ends {notice.when}</b> ({prettyDate(notice.until)}).
      Renew before then so you do not lose your lessons, modules and
      certificate.{" "}
      {notice.contact && (
        <a href={notice.contact} target="_blank" rel="noopener noreferrer">
          Contact the academy to renew
        </a>
      )}
    </div>
  );
}