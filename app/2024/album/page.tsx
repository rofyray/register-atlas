import type { Metadata } from "next";
import Album from "@/components/Album";
import { ALBUM } from "@/lib/copy";
import { entries } from "@/lib/data";

export const metadata: Metadata = { title: `${ALBUM.title}, 2024` };

export default function AlbumPage2024() {
  return <div className="wrap"><Album edition="2024" entries={entries} /></div>;
}
