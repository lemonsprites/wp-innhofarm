"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

const INPUT_CLASS =
  "mt-1.5 w-full rounded-sm border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500";

/** Formulir komentar berita (POST ke /api/comments -> WordPress). */
export function CommentForm({ postId }: { postId: number }) {
  const router = useRouter();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postId,
          authorName: data.get("authorName"),
          authorEmail: data.get("authorEmail"),
          content: data.get("content"),
          website: data.get("website"),
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
      } | null;

      if (!response.ok || !result?.ok) {
        setStatus("error");
        setMessage(
          result?.error ??
            "Komentar gagal dikirim. Silakan periksa isian lalu coba lagi.",
        );
        return;
      }

      form.reset();
      setStatus("success");
      setMessage(
        result.message ??
          "Terima kasih! Komentar Anda sudah terkirim dan menunggu moderasi.",
      );
      router.refresh();
    } catch {
      setStatus("error");
      setMessage(
        "Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="comment-author-name"
            className="text-sm font-medium text-stone-800"
          >
            Nama <span className="text-red-600">*</span>
          </label>
          <input
            id="comment-author-name"
            name="authorName"
            type="text"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="Nama Anda"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label
            htmlFor="comment-author-email"
            className="text-sm font-medium text-stone-800"
          >
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="comment-author-email"
            name="authorEmail"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            placeholder="nama@email.com"
            className={INPUT_CLASS}
          />
          <p className="mt-1 text-xs text-stone-500">
            Tidak dipublikasikan.
          </p>
        </div>
      </div>

      <div>
        <label
          htmlFor="comment-content"
          className="text-sm font-medium text-stone-800"
        >
          Komentar <span className="text-red-600">*</span>
        </label>
        <textarea
          id="comment-content"
          name="content"
          required
          minLength={2}
          maxLength={2000}
          rows={4}
          placeholder="Tulis pendapat, pertanyaan, atau tanggapan Anda…"
          className={`${INPUT_CLASS} resize-y`}
        />
      </div>

      {/* Honeypot anti-bot (tidak terlihat oleh pengunjung). */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="comment-website">Website</label>
        <input
          id="comment-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Mengirim…" : "Kirim Komentar"}
        </button>
        {status === "success" && message ? (
          <p role="status" className="text-sm text-emerald-700">
            {message}
          </p>
        ) : null}
        {status === "error" && message ? (
          <p role="alert" className="text-sm text-red-700">
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
