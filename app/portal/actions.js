"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "../../lib/supabase/server";
import { serviceClient } from "../../lib/supabase/service";

// Marks a quiz on the server (the database function holds the answers), saves the score and returns the result.
export async function submitQuiz(_prev, fd) {
  try {
    const quiz = Number(fd.get("quiz"));
    let answers;
    try { answers = JSON.parse(String(fd.get("answers") || "[]")); } catch { return { ok: false, msg: "Could not read your answers." }; }
    if (!Number.isInteger(quiz) || quiz <= 0 || !Array.isArray(answers) || answers.length > 100) return { ok: false, msg: "Could not read your answers." };
    const { data, error } = await createClient().rpc("submit_quiz", { p_quiz: quiz, p_answers: answers });
    if (error) return { ok: false, msg: error.message };
    revalidatePath("/portal/quizzes");
    return { ok: true, msg: "", score: data.score, total: data.total, key: data.key };
  } catch (e) {
    console.error(e);
    return { ok: false, msg: "Something went wrong. Please try again." };
  }
}


const IMG_EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

async function readImage(fd, field, maxBytes) {
  const f = fd.get(field);
  if (!f || typeof f === "string" || !f.size) return { err: "Choose a picture first." };
  const ext = IMG_EXT[f.type];
  if (!ext) return { err: "Use a JPG, PNG or WebP picture." };
  if (f.size > maxBytes) return { err: "That picture is too big. Choose one under " + Math.round(maxBytes / 1048576) + " MB." };
  return { ext, type: f.type, buf: Buffer.from(await f.arrayBuffer()) };
}

/** Student (or any signed-in user) uploads their own portrait profile photo. */
export async function setMyAvatar(_prev, fd) {
  try {
    const s = createClient();
    const { data: { user } } = await s.auth.getUser();
    if (!user) return { ok: false, msg: "Please log in again." };

    if (fd.get("remove") === "1") {
      try {
        const svc = serviceClient();
        await svc.storage.from("avatars").remove(Object.values(IMG_EXT).map((x) => `${user.id}.${x}`));
      } catch {}
      const { error } = await s.from("profiles").update({ avatar_url: null }).eq("id", user.id);
      if (error) return { ok: false, msg: error.message };
      revalidatePath("/portal/profile");
      revalidatePath("/portal");
      return { ok: true, msg: "Picture removed.", url: "" };
    }

    const img = await readImage(fd, "photo", 1.5 * 1048576);
    if (img.err) return { ok: false, msg: img.err };

    let svc;
    try { svc = serviceClient(); } catch (e) {
      return { ok: false, msg: "Picture storage is not set up yet. Contact the academy." };
    }
    const path = `${user.id}.${img.ext}`;
    const up = await svc.storage.from("avatars").upload(path, img.buf, { contentType: img.type, upsert: true });
    if (up.error) {
      return { ok: false, msg: /bucket|not found/i.test(up.error.message)
        ? "Picture storage is not set up yet. Contact the academy."
        : "Could not upload: " + up.error.message };
    }
    const url = svc.storage.from("avatars").getPublicUrl(path).data.publicUrl + "?v=" + Date.now();
    const { error } = await s.from("profiles").update({ avatar_url: url }).eq("id", user.id);
    if (error) {
      return { ok: false, msg: /avatar_url/.test(error.message)
        ? "Picture storage is not set up yet. Contact the academy."
        : error.message };
    }
    revalidatePath("/portal/profile");
    revalidatePath("/portal");
    return { ok: true, msg: "Picture saved.", url };
  } catch (e) {
    console.error(e);
    return { ok: false, msg: "Something went wrong. Please try again." };
  }
}
