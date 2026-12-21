import { revalidateTag } from "next/cache";

interface CommentPayload {
  postId?: unknown;
  authorName?: unknown;
  authorEmail?: unknown;
  content?: unknown;
  website?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asTrimmedString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function jsonError(error: string, status: number) {
  return Response.json({ ok: false, error }, { status });
}

/**
 * Proxy pengiriman komentar ke WordPress REST API.
 * Komentar selalu disimpan dengan status "hold" (menunggu moderasi admin WP).
 */
export async function POST(request: Request) {
  const baseUrl = (process.env.WORDPRESS_API_URL ?? "").replace(/\/+$/, "");
  const user = process.env.WORDPRESS_AUTH_USER;
  const password = process.env.WORDPRESS_AUTH_PASSWORD;

  if (!baseUrl || !user || !password) {
    return jsonError("Layanan komentar belum dikonfigurasi di server.", 500);
  }

  let payload: CommentPayload;
  try {
    payload = (await request.json()) as CommentPayload;
  } catch {
    return jsonError("Format permintaan tidak valid.", 400);
  }

  const postId = Number(payload.postId);
  if (!Number.isInteger(postId) || postId <= 0) {
    return jsonError("Berita tidak valid.", 400);
  }

  // Honeypot anti-bot: field tersembunyi yang hanya diisi bot.
  if (asTrimmedString(payload.website, 200).length > 0) {
    return Response.json(
      { ok: true, message: "Terima kasih, komentar Anda sudah terkirim." },
      { status: 201 },
    );
  }

  const authorName = asTrimmedString(payload.authorName, 80);
  const authorEmail = asTrimmedString(payload.authorEmail, 120);
  const content = asTrimmedString(payload.content, 2000);

  if (authorName.length < 2) {
    return jsonError("Nama minimal 2 karakter.", 400);
  }
  if (!EMAIL_PATTERN.test(authorEmail)) {
    return jsonError("Alamat email tidak valid.", 400);
  }
  if (content.length < 2) {
    return jsonError("Komentar minimal 2 karakter.", 400);
  }

  const auth = Buffer.from(`${user}:${password}`).toString("base64");

  try {
    const response = await fetch(`${baseUrl}/wp-json/wp/v2/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify({
        post: postId,
        author_name: authorName,
        author_email: authorEmail,
        content,
        status: "hold",
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      id?: number;
      code?: string;
      message?: string;
    } | null;

    if (!response.ok) {
      const code = data?.code;
      const error =
        code === "comment_duplicate"
          ? "Komentar yang sama sudah pernah dikirim."
          : code === "comment_flood"
            ? "Anda mengirim komentar terlalu cepat. Tunggu sebentar lalu coba lagi."
            : code === "rest_comment_closed"
              ? "Kolom komentar untuk berita ini sedang ditutup."
              : "Komentar gagal dikirim. Silakan coba lagi.";
      const status =
        code === "comment_flood" ? 429 : code === "comment_duplicate" ? 409 : 400;
      return jsonError(error, status);
    }

    // Segarkan cache komentar (bila komentar langsung ditampilkan).
    revalidateTag(`comments-${postId}`, { expire: 0 });

    return Response.json(
      {
        ok: true,
        message:
          "Terima kasih! Komentar Anda sudah terkirim dan akan tampil setelah dimoderasi.",
      },
      { status: 201 },
    );
  } catch {
    return jsonError(
      "Tidak dapat terhubung ke layanan komentar. Silakan coba beberapa saat lagi.",
      502,
    );
  }
}
