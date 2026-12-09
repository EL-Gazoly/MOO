import { cn } from "@/lib/utils";

/** The MOO mascot's face, as vector so it stays crisp at any size. */
export function CowFace({ className }: { className?: string }) {
  const ink = "#1E1E1E";
  return (
    <svg viewBox="0 0 100 100" fill="none" className={cn("size-8", className)} aria-hidden>
      <path d="M31 25 24 8l15 9z" fill="#F6E7B4" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M69 25 76 8 61 17z" fill="#F6E7B4" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="13" cy="42" rx="12" ry="6.5" transform="rotate(-18 13 42)" fill="#fff" stroke={ink} strokeWidth="3" />
      <ellipse cx="87" cy="42" rx="12" ry="6.5" transform="rotate(18 87 42)" fill={ink} stroke={ink} strokeWidth="3" />
      <path d="M50 17c-17 0-28 10-28 28 0 9 3 16 7 22h42c4-6 7-13 7-22 0-18-11-28-28-28z" fill="#fff" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M58 18c13 0 21 9 20 22-9 2-17-2-20-9-2-5-2-9 0-13z" fill={ink} />
      <circle cx="36" cy="46" r="3.6" fill={ink} />
      <circle cx="64" cy="46" r="3.6" fill={ink} />
      <ellipse cx="50" cy="71" rx="24" ry="17" fill="#F2A2B3" stroke={ink} strokeWidth="3" />
      <ellipse cx="41" cy="68" rx="3" ry="4.6" fill={ink} />
      <ellipse cx="59" cy="68" rx="3" ry="4.6" fill={ink} />
      <path d="M43 78q7 5 14 0" stroke={ink} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

