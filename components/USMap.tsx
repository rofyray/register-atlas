"use client";
import { useRef, useState } from "react";
import styles from "./USMap.module.css";

export type Paint = { fill: string; opacity?: number; dashed?: boolean; dotted?: boolean; light?: boolean };

// Small eastern states get a labeled box in the Atlantic so they are easy to pick.
const SMALL = ["VT", "NH", "MA", "RI", "CT", "NJ", "DE", "MD", "DC"];

type Props = {
  paths: Record<string, string>;
  names: Record<string, string>;
  paint: (code: string) => Paint;
  selected: string | null;
  onPick: (code: string) => void;
  tip: (code: string) => string;
  label: string;
};

export default function USMap({ paths, names, paint, selected, onPick, tip, label }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<{ code: string; x: number; y: number } | null>(null);

  const move = (code: string) => (e: React.PointerEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (r && e.pointerType === "mouse") setHover({ code, x: e.clientX - r.left, y: e.clientY - r.top });
  };
  const keys = (code: string) => (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onPick(code);
    }
  };
  const common = (code: string) => ({
    role: "button",
    tabIndex: 0,
    "aria-label": names[code],
    "aria-pressed": selected === code,
    onClick: () => onPick(code),
    onKeyDown: keys(code),
    onPointerMove: move(code),
    onPointerLeave: () => setHover(null),
  });

  const order = Object.keys(paths).sort((a, b) => (a === selected ? 1 : b === selected ? -1 : 0));
  return (
    <div className={styles.wrap} ref={box}>
      <svg viewBox="-10 -10 1040 625" className={styles.map} role="group" aria-label={label}>
        {order.map((code) => {
          const p = paint(code);
          return (
            <path
              key={code}
              d={paths[code]}
              className={styles.state}
              data-selected={selected === code || undefined}
              style={{ fill: p.fill, opacity: p.opacity ?? 1 }}
              strokeDasharray={p.dotted ? "1.5 3" : p.dashed ? "4 3" : undefined}
              {...common(code)}
            />
          );
        })}
        {SMALL.map((code, i) => {
          const p = paint(code);
          const y = 128 + i * 25;
          return (
            <g key={code} className={styles.small} data-selected={selected === code || undefined} {...common(code)}>
              <rect x={972} y={y} width={46} height={19} rx={2} style={{ fill: p.fill, opacity: p.opacity ?? 1 }} />
              <text x={995} y={y + 13.5} textAnchor="middle" data-light={p.light || undefined}>{code}</text>
            </g>
          );
        })}
      </svg>
      {hover && (
        <div className={styles.tip} style={{ left: hover.x, top: hover.y }} aria-hidden="true">
          <b>{names[hover.code]}</b> {tip(hover.code)}
        </div>
      )}
    </div>
  );
}
