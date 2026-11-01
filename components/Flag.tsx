import { flagFull, flagThumb } from "@/lib/format";

/** A state flag. Thumbnails for small uses; the original SVG when shown large. */
export default function Flag({ code, className, large = false, label }: { code: string; className?: string; large?: boolean; label?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={large ? flagFull(code) : flagThumb(code)}
      alt={label ?? ""}
      className={`flag ${className ?? ""}`}
      loading={large ? "eager" : "lazy"}
      decoding="async"
      width={large ? 300 : 60}
      height={large ? 200 : 40}
    />
  );
}
