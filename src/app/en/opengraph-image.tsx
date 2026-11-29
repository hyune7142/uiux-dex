import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI & UX Glossary: Try Each Term, Then Tell AI Exactly What You Mean — UI · UX Dex";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "UI & UX Glossary", title: "Try each UI & UX term, then tell AI exactly what you mean", subtitle: "Components · Layout · Motion · UX principles · Style" });
}
