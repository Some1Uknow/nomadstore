import { clsx } from "clsx";

const coverColors: Record<string, string> = {
  "seed-cover-red": "#d94a38",
  "seed-cover-green": "#147c55",
  "seed-cover-cyan": "#3c8f9e"
};

export function ProductCover({
  title,
  coverImageKey,
  className
}: {
  title: string;
  coverImageKey?: string;
  className?: string;
}) {
  const color = coverColors[coverImageKey ?? ""] ?? "#e2b23a";
  const initials = title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  return (
    <div
      className={clsx(
        "product-cover grid aspect-[4/3] place-items-center border border-[var(--ink)] p-4 text-center",
        className
      )}
      style={{ "--cover-color": color } as React.CSSProperties}
      aria-label={`${title} cover`}
    >
      <span className="grid size-20 place-items-center border border-[var(--ink)] bg-[var(--paper-soft)] text-3xl font-black">
        {initials || "NS"}
      </span>
    </div>
  );
}
