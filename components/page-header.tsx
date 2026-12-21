interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

/** Header halaman listing (Berita, Dokumentasi, Galeri). */
export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
          {description}
        </p>
      ) : null}
    </header>
  );
}
