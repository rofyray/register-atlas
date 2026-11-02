import type { Metadata } from "next";
import Album from "@/components/Album";
import { ALBUM } from "@/lib/copy";
import { entries } from "@/lib/data";

export const metadata: Metadata = { title: ALBUM.title };

export default function AlbumPage() {
  return <div className="wrap"><Album edition="2026" entries={entries} /></div>;
}
