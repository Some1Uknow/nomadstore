import Image from "next/image";
import { clsx } from "clsx";

export function AuddMark({
  className,
  size = "md"
}: {
  className?: string;
  size?: "xs" | "sm" | "md";
}) {
  return (
    <span
      className={clsx(
        "audd-mark",
        size === "xs" && "audd-mark-xs",
        size === "sm" && "audd-mark-sm",
        size === "md" && "audd-mark-md",
        className
      )}
      aria-label="AUDD"
      title="AUDD"
    >
      <Image
        src="/audd-logo-blue.png"
        alt=""
        aria-hidden
        width={512}
        height={512}
        className="audd-mark-image"
      />
    </span>
  );
}
