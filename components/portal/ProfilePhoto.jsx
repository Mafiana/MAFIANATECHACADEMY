"use client";
import { useRef, useState } from "react";
import Avatar from "../Avatar";
import { resizeImage } from "../../lib/resizeImage";
import { setMyAvatar } from "../../app/portal/actions";

/** Portrait-friendly profile photo uploader for the signed-in student. */
export default function ProfilePhoto({ name = "", initialUrl = "" }) {
  const [url, setUrl] = useState(initialUrl || "");
  const [msg, setMsg] = useState({ ok: null, text: "" });
  const [busy, setBusy] = useState(false);
  const input = useRef(null);

  async function send(fd) {
    setBusy(true);
    setMsg({ ok: null, text: "" });
    try {
      const r = await setMyAvatar(null, fd);
      setMsg({ ok: r.ok, text: r.msg || "" });
      if (r.ok) setUrl(r.url || "");
    } catch {
      setMsg({ ok: false, text: "Could not upload. Try again." });
    }
    setBusy(false);
  }

  async function pick(e) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      // Keep portrait orientation; circular crop is CSS object-fit: cover
      const blob = await resizeImage(f, 640, 0.88, false);
      const fd = new FormData();
      fd.set("photo", new File([blob], "photo.jpg", { type: "image/jpeg" }));
      await send(fd);
    } catch (err) {
      setMsg({ ok: false, text: err.message || "Could not read that picture." });
    }
  }

  function remove() {
    const fd = new FormData();
    fd.set("remove", "1");
    send(fd);
  }

  return (
    <div className="card" style={{ marginBottom: 16 }}>
      <h3>Profile picture</h3>
      <p className="m" style={{ margin: "0 0 12px" }}>
        Add a clear portrait photo of yourself. It appears on your portal and in the academy records.
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <Avatar name={name} src={url} size={96} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input ref={input} type="file" accept="image/*" hidden onChange={pick} />
          <button type="button" className="btn sm" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? "Uploading…" : url ? "Change picture" : "Add picture"}
          </button>
          {url && (
            <button type="button" className="btn ghost sm" disabled={busy} onClick={remove}>
              Remove
            </button>
          )}
        </div>
      </div>
      {msg.text && (
        <p className={"adm-msg " + (msg.ok ? "ok" : "bad")} role={msg.ok ? "status" : "alert"} style={{ marginTop: 12 }}>
          {msg.text}
        </p>
      )}
    </div>
  );
}
