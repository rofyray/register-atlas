"use client";
import { useRef, useState } from "react";
import styles from "../USMap.module.css";
import type { Paint } from "../USMap";

type Props = {
  map: { viewBox: string; paths: Record<string, string>; labels: Record<string, [number, number]> };
  names: Record<string, string>;
  paint: (code: string) => Paint & { outline?: string };
  selected: string | null;
  onPick: (code: string) => void;
  tip: (code: string) => string;
  label: string;
};

/** Nigeria's 36 states and the FCT, each labeled with its code. */
export default function NgMap({ map, names, paint, selected, onPick, tip, label }: Props) {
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
  const order = Object.keys(map.paths).sort((a, b) => (a === selected ? 1 : b === selected ? -1 : 0));
  const [, , w, h] = map.viewBox.split(" ").map(Number);

  return (
    <div className={styles.wrap} ref={box}>
      <svg viewBox={`-6 -6 ${w + 12} ${h + 12}`} className={styles.map} role="group" aria-label={label}>
        {order.map((code) => {
          const p = paint(code);
          return (
            <path
              key={code}
              d={map.paths[code]}
              className={styles.state}
              data-selected={selected === code || undefined}
              style={{ fill: p.fill, opacity: p.opacity ?? 1, stroke: selected === code ? undefined : p.outline }}
              strokeDasharray={p.dotted ? "1.5 3" : p.dashed ? "4 3" : undefined}
              role="button"
              tabIndex={0}
              aria-label={names[code]}
              aria-pressed={selected === code}
              onClick={() => onPick(code)}
              onKeyDown={keys(code)}
              onPointerMove={move(code)}
              onPointerLeave={() => setHover(null)}
            />
          );
        })}
        <g aria-hidden="true">
          {Object.entries(map.labels).map(([code, [x, y]]) => (
            <text key={code} x={x} y={y + 4} textAnchor="middle" className={styles.label} data-light={paint(code).light || undefined}>{code}</text>
          ))}
        </g>
      </svg>
      {hover && (
        <div className={styles.tip} style={{ left: hover.x, top: hover.y }} aria-hidden="true">
          <b>{names[hover.code]}</b> {tip(hover.code)}
        </div>
      )}
    </div>
  );
}
