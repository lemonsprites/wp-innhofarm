const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

/** Format tanggal ISO menjadi format Indonesia, mis. "21 Juli 2026". */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return dateFormatter.format(date);
}

/** Estimasi waktu baca (menit) dari HTML konten. */
export function readingTime(html: string): string {
  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const words = text ? text.split(" ").length : 0;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} menit baca`;
}

const agendaDateFormatter = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});
const agendaDayFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  timeZone: "Asia/Jakarta",
});
const agendaMonthFormatter = new Intl.DateTimeFormat("id-ID", {
  month: "short",
  timeZone: "Asia/Jakarta",
});

function parseAgendaDate(date: string): Date | null {
  const parsed = new Date(`${date}T00:00:00+07:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/** Format tanggal agenda (YYYY-MM-DD) menjadi tanggal Indonesia lengkap. */
export function formatAgendaDate(date: string): string {
  const parsed = parseAgendaDate(date);
  if (!parsed) return formatDate(date);
  return agendaDateFormatter.format(parsed);
}

/** Rentang tanggal agenda: satu hari atau beberapa hari. */
export function formatAgendaDateRange(
  startDate: string,
  endDate?: string | null,
): string {
  const start = formatAgendaDate(startDate);
  if (!endDate || endDate === startDate) return start;
  return `${start} – ${formatAgendaDate(endDate)}`;
}

/** Bagian tanggal untuk badge kartu agenda (hari + bulan singkat). */
export function getAgendaDateParts(date: string): {
  day: string;
  month: string;
} {
  const parsed = parseAgendaDate(date);
  if (!parsed) return { day: "", month: "" };
  return {
    day: agendaDayFormatter.format(parsed),
    month: agendaMonthFormatter.format(parsed).replace(/\.$/, ""),
  };
}
