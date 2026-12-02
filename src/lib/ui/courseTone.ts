/**
 * A colour per course, so a course reads the same on the dashboard, its page,
 * quiz chips and the Playground. Derived from the title for now; a per-course
 * colour field can replace this later without touching the screens.
 * Class strings are spelled out in full so Tailwind keeps them.
 */
export type CourseTone = { solid: string; soft: string; ink: string; bar: string; ring: string };

const TONES: CourseTone[] = [
  { solid: "bg-[#2a5cf0] text-white", soft: "bg-[#e3ecff]", ink: "text-[#1d4fd8]", bar: "bg-[#2a5cf0]", ring: "border-[#9fbaff]" },
  { solid: "bg-[#1f9d55] text-white", soft: "bg-[#e2f5e9]", ink: "text-[#157a3c]", bar: "bg-[#1f9d55]", ring: "border-[#8fd3a8]" },
  { solid: "bg-[#f08a24] text-white", soft: "bg-[#fff1e0]", ink: "text-[#a24a07]", bar: "bg-[#f08a24]", ring: "border-[#f7c48f]" },
  { solid: "bg-[#6d3ae0] text-white", soft: "bg-[#efe8ff]", ink: "text-[#6430d6]", bar: "bg-[#6d3ae0]", ring: "border-[#c9b6f5]" },
  { solid: "bg-[#0f7c99] text-white", soft: "bg-[#e3f3f8]", ink: "text-[#0f5d75]", bar: "bg-[#0f7c99]", ring: "border-[#9fd3e3]" },
  { solid: "bg-[#d23f6a] text-white", soft: "bg-[#fde6ee]", ink: "text-[#a82a52]", bar: "bg-[#d23f6a]", ring: "border-[#f2a8bf]" },
];

export function courseTone(key: string): CourseTone {
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) | 0;
  return TONES[Math.abs(hash) % TONES.length];
}
