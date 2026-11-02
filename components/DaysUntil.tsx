"use client";
import { useEffect, useState } from "react";
import { dayOf } from "@/lib/format";

/** "in N days" from the visitor's own date; empty until mounted so the build date never shows. */
export default function DaysUntil({ date, className }: { date: string; className?: string }) {
  const [text, setText] = useState(" ");
  useEffect(() => {
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const days = Math.round((dayOf(date).getTime() - dayOf(today).getTime()) / 864e5);
    setText(days > 1 ? `in ${days} days` : days === 1 ? "tomorrow" : days === 0 ? "today" : "held");
  }, [date]);
  return <span className={className}>{text}</span>;
}
