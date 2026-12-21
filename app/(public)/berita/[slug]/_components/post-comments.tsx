import { formatDate } from "@/lib/format";
import { getPostComments } from "@/lib/wp";
import { CommentForm } from "./comment-form";

interface PostCommentsProps {
  postId: number;
  commentsOpen: boolean;
}

/** Bagian komentar berita: daftar komentar disetujui + formulir kirim. */
export async function PostComments({
  postId,
  commentsOpen,
}: PostCommentsProps) {
  const comments = await getPostComments(postId);

  return (
    <section id="komentar" className="mt-14 scroll-mt-24 border-t border-stone-200 pt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">
          Komentar
        </h2>
        <span className="text-sm text-stone-500">
          {comments.length} komentar
        </span>
      </div>

      {comments.length > 0 ? (
        <ol className="mt-6 space-y-4">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="rounded-sm border border-stone-200 bg-white p-4 shadow-sm sm:p-5"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-emerald-50 text-sm font-semibold uppercase text-emerald-700"
                >
                  {comment.authorName.charAt(0) || "?"}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <p className="text-sm font-semibold text-stone-900">
                      {comment.authorName}
                    </p>
                    <time
                      dateTime={comment.date}
                      className="text-xs text-stone-500"
                    >
                      {formatDate(comment.date)}
                    </time>
                  </div>
                  <p className="mt-1.5 whitespace-pre-line break-words text-sm leading-6 text-stone-700">
                    {comment.content}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-4 text-sm text-stone-600">
          Belum ada komentar. Bagikan pendapat atau pertanyaan Anda melalui
          formulir di bawah.
        </p>
      )}

      {commentsOpen ? (
        <div className="mt-8 rounded-sm border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-base font-semibold tracking-tight text-stone-900">
            Tulis komentar
          </h3>
          <p className="mt-1 text-xs text-stone-500">
            Komentar akan tampil setelah dimoderasi oleh admin.
          </p>
          <CommentForm postId={postId} />
        </div>
      ) : (
        <p className="mt-6 rounded-sm border border-stone-200 bg-white p-4 text-sm text-stone-500 shadow-sm">
          Kolom komentar untuk berita ini sedang ditutup.
        </p>
      )}
    </section>
  );
}
