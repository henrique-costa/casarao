interface SectionHeadingProps {
  subtitle: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  subtitle,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`mb-12 ${alignment}`}>
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-section-subtitle">
        {subtitle}
      </p>
      <h2 className="font-serif text-3xl font-bold text-section-heading md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-section-text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
