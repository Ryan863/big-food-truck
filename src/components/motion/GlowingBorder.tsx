import type { ReactNode } from "react";

export function GlowingBorder({
  children,
  className = "",
  innerClassName = "bg-[#141311]",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-xl p-[1.5px] ${className}`}>
      <div
        className="animate-spin-slow pointer-events-none absolute inset-[-120%] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#F2B035_20%,transparent_45%,#D97706_70%,transparent_100%)] opacity-60 blur-[2px]"
        aria-hidden="true"
      />
      <div className={`relative z-10 h-full w-full rounded-[11px] ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}
