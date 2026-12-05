import type { Project } from "@/data/profile";

/** Abstract illustrative visuals. These are NOT real screenshots. */
export default function ProjectMockup({
  variant,
  compact = false,
}: {
  variant: Project["variant"];
  compact?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-cyan/20 bg-gradient-to-br from-deep to-navy ${compact ? "h-32 sm:h-40" : "h-44 sm:h-52"}`}>
      <svg viewBox="0 0 400 200" className="h-full w-full" role="img" aria-label="Illustrative mockup, not a real screenshot" preserveAspectRatio="xMidYMid slice">
        {variant === "dashboard" && (<>
          <rect x="16" y="16" width="368" height="22" rx="6" fill="#1677C8" opacity=".35" />
          {[0, 1, 2].map((i) => <rect key={i} x={16 + i * 124} y="50" width="116" height="44" rx="8" fill="#45B6E8" opacity=".18" />)}
          {[40, 70, 55, 95, 80, 110, 90].map((h, i) => <rect key={i} x={24 + i * 34} y={190 - h} width="22" height={h} rx="4" fill="#45B6E8" opacity={0.35 + i * 0.07} />)}
          <rect x="260" y="104" width="124" height="86" rx="8" fill="#1677C8" opacity=".2" />
        </>)}
        {variant === "network" && (<>
          {[[70,60],[200,40],[330,70],[120,140],[260,150],[200,95]].map(([x,y],i,a)=>(
            <g key={i}>{a.slice(i+1).map(([x2,y2],j)=><line key={j} x1={x} y1={y} x2={x2} y2={y2} stroke="#45B6E8" strokeOpacity=".25" />)}
            <circle cx={x} cy={y} r="13" fill="#1677C8" opacity=".6" /><circle cx={x} cy={y} r="5" fill="#45B6E8" /></g>
          ))}
        </>)}
        {variant === "wave" && (<>
          <path d="M0 90 Q 25 20 50 90 T 100 90 T 150 90 T 200 90 T 250 90 T 300 90 T 350 90 T 400 90" fill="none" stroke="#45B6E8" strokeWidth="3" />
          {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={20 + i * 37} y="125" width="30" height="60" rx="4" fill="#EAF2FA" opacity=".85" />)}
          {[1, 2, 4, 5, 6, 8].map((i) => <rect key={i} x={20 + i * 37 - 9} y="125" width="18" height="36" rx="3" fill="#071426" />)}
        </>)}
        {variant === "terminal" && (<>
          <rect x="16" y="16" width="368" height="168" rx="10" fill="#071426" stroke="#45B6E8" strokeOpacity=".4" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x="32" y={36 + i * 24} width={120 + ((i * 53) % 180)} height="8" rx="4" fill="#45B6E8" opacity={0.5 - i * 0.05} />)}
        </>)}
      </svg>
      <span className="absolute bottom-2 right-2 rounded-full bg-navy/80 px-2.5 py-1 text-[11px] text-soft/70">Illustrative mockup</span>
    </div>
  );
}
