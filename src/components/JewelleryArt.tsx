import type { ArtworkVariant } from "@/data/catalog";

interface JewelleryArtProps {
  variant: ArtworkVariant;
  image?: string;
  alt: string;
  className?: string;
}

const BACKGROUNDS: Record<ArtworkVariant, string> = {
  "bridal-kundan":
    "bg-[radial-gradient(circle_at_30%_25%,#fff7e8_0%,#f0dfc4_48%,#dec39c_100%)]",
  "maharashtrian-thushi":
    "bg-[radial-gradient(circle_at_35%_25%,#fff5eb_0%,#eed5bd_50%,#cfa484_100%)]",
  "ad-choker":
    "bg-[radial-gradient(circle_at_50%_22%,#2f2a33_0%,#1c1921_65%,#121016_100%)]",
  "meenakari-jhumka":
    "bg-[radial-gradient(circle_at_30%_25%,#fbf6ee_0%,#eadbc6_55%,#d5be9e_100%)]",
  "oxidised-boho":
    "bg-[radial-gradient(circle_at_35%_25%,#3a3d42_0%,#25282c_60%,#181a1d_100%)]",
  "antitarnish-daily":
    "bg-[radial-gradient(circle_at_35%_25%,#ffffff_0%,#f4ede3_55%,#e5d7c3_100%)]",
  "pearl-bangles":
    "bg-[radial-gradient(circle_at_30%_25%,#fdf7ef_0%,#efe0cf_55%,#dcc2a4_100%)]",
  "temple-haram":
    "bg-[radial-gradient(circle_at_35%_25%,#3a1d22_0%,#251115_65%,#170a0d_100%)]",
};

export function JewelleryArt({ variant, image, alt, className = "" }: JewelleryArtProps) {
  if (image) {
    return (
      <div className={`relative overflow-hidden bg-sand ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${BACKGROUNDS[variant]} ${className}`}
      aria-label={alt}
    >
      {/* Soft ambient studio highlight */}
      <div className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-white/20 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-amber-300/15 blur-2xl" />

      {variant === "bridal-kundan" && (
        <svg viewBox="0 0 260 220" className="h-4/5 w-4/5 drop-shadow-[0_12px_18px_rgba(70,40,12,0.18)]">
          <defs>
            <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5d98e" />
              <stop offset="50%" stopColor="#c99a3e" />
              <stop offset="100%" stopColor="#8d6220" />
            </linearGradient>
          </defs>
          {/* Necklace Cord */}
          <path d="M55 32 Q130 92 205 32" fill="none" stroke="url(#goldGrad)" strokeWidth="2.5" strokeDasharray="3 3" />
          {/* Choker Arc */}
          <path d="M62 66 Q130 128 198 66" fill="none" stroke="url(#goldGrad)" strokeWidth="14" strokeLinecap="round" />
          {/* Kundan Stones along Choker */}
          {[76, 94, 112, 130, 148, 166, 184].map((x, idx) => {
            const y = 74 + Math.sin(((idx + 1) / 8) * Math.PI) * 26;
            return (
              <g key={x}>
                <polygon points={`${x},${y - 6} ${x + 6},${y} ${x},${y + 6} ${x - 6},${y}`} fill="#fffdf8" stroke="#9e6f23" strokeWidth="1.2" />
                <circle cx={x} cy={y + 11} r="2.8" fill="#faf5ec" stroke="#d4b06a" strokeWidth="0.6" />
              </g>
            );
          })}
          {/* Lower Rani Haar */}
          <path d="M46 72 Q130 205 214 72" fill="none" stroke="url(#goldGrad)" strokeWidth="3.5" />
          <path d="M54 80 Q130 185 206 80" fill="none" stroke="#f7f1e6" strokeWidth="2.5" strokeDasharray="1 6" strokeLinecap="round" />
          {/* Center Bridal Pendant */}
          <circle cx="130" cy="148" r="19" fill="url(#goldGrad)" />
          <circle cx="130" cy="148" r="13" fill="#7a2632" />
          <polygon points="130,138 137,148 130,158 123,148" fill="#fffdf8" />
          {/* Pearl Drops */}
          {[116, 123, 130, 137, 144].map((x, i) => (
            <circle key={x} cx={x} cy={171 + (i === 2 ? 4 : i === 1 || i === 3 ? 2 : 0)} r="3.2" fill="#fcfaf5" stroke="#c99a3e" strokeWidth="0.7" />
          ))}
          {/* Maang Tikka Accent Top */}
          <line x1="130" y1="16" x2="130" y2="42" stroke="url(#goldGrad)" strokeWidth="2" />
          <circle cx="130" cy="48" r="8" fill="url(#goldGrad)" />
          <circle cx="130" cy="48" r="4.5" fill="#fffdf8" />
        </svg>
      )}

      {variant === "maharashtrian-thushi" && (
        <svg viewBox="0 0 260 220" className="h-4/5 w-4/5 drop-shadow-[0_12px_18px_rgba(85,45,15,0.18)]">
          <defs>
            <radialGradient id="beadGold" cx="35%" cy="35%">
              <stop offset="0%" stopColor="#ffe7a3" />
              <stop offset="60%" stopColor="#c8922f" />
              <stop offset="100%" stopColor="#7c5312" />
            </radialGradient>
          </defs>
          {/* Woven Thushi Golden Beads */}
          {Array.from({ length: 17 }).map((_, i) => {
            const t = i / 16;
            const x = 52 + t * 156;
            const y = 65 + Math.sin(t * Math.PI) * 52;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="7.5" fill="url(#beadGold)" />
                <circle cx={x} cy={y + 11} r="5.5" fill="url(#beadGold)" />
              </g>
            );
          })}
          {/* Center Motif */}
          <circle cx="130" cy="136" r="14" fill="url(#beadGold)" />
          <circle cx="130" cy="136" r="7" fill="#7a2632" />
          <circle cx="130" cy="155" r="4" fill="#fffcf7" />
          {/* Maharashtrian Bridal Nath (Nose Ring) */}
          <path d="M188 148 A18 18 0 1 1 168 164" fill="none" stroke="#c8922f" strokeWidth="2.5" />
          {[0, 1, 2, 3, 4].map((idx) => (
            <circle key={idx} cx={172 + idx * 5} cy={173 - idx * 2} r="3" fill="#fffcf7" stroke="#c8922f" strokeWidth="0.6" />
          ))}
          <circle cx="188" cy="166" r="3.5" fill="#7a2632" />
        </svg>
      )}

      {variant === "ad-choker" && (
        <svg viewBox="0 0 260 220" className="h-4/5 w-4/5 drop-shadow-[0_10px_24px_rgba(255,255,255,0.16)]">
          <defs>
            <linearGradient id="silverGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#d8dce6" />
              <stop offset="100%" stopColor="#949aa8" />
            </linearGradient>
          </defs>
          {/* Twin Baguette AD Collar */}
          <path d="M52 68 Q130 148 208 68" fill="none" stroke="url(#silverGrad)" strokeWidth="10" strokeLinecap="round" />
          <path d="M62 78 Q130 156 198 78" fill="none" stroke="#e9edf7" strokeWidth="3" strokeLinecap="round" />
          {Array.from({ length: 13 }).map((_, i) => {
            const t = i / 12;
            const x = 62 + t * 136;
            const y = 74 + Math.sin(t * Math.PI) * 38;
            return (
              <g key={i}>
                <rect x={x - 3.5} y={y - 6} width="7" height="12" rx="1.5" fill="#ffffff" stroke="#b9c0cf" strokeWidth="0.8" />
                <circle cx={x} cy={y + 13} r="3.2" fill="#ffffff" />
              </g>
            );
          })}
          {/* Center Teardrop AD */}
          <polygon points="130,126 140,145 130,164 120,145" fill="#ffffff" stroke="#d0d7e6" strokeWidth="1.5" />
          {/* Sparkle stars */}
          <path d="M196 42 L199 50 L207 53 L199 56 L196 64 L193 56 L185 53 L193 50 Z" fill="#ffffff" opacity="0.85" />
          <path d="M64 46 L66 51 L71 53 L66 55 L64 60 L62 55 L57 53 L62 51 Z" fill="#ffffff" opacity="0.7" />
        </svg>
      )}

      {variant === "meenakari-jhumka" && (
        <svg viewBox="0 0 260 220" className="h-4/5 w-4/5 drop-shadow-[0_12px_18px_rgba(70,40,12,0.16)]">
          <defs>
            <linearGradient id="jhumkaGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f3d488" />
              <stop offset="55%" stopColor="#bd8d34" />
              <stop offset="100%" stopColor="#7f5818" />
            </linearGradient>
          </defs>
          {[92, 168].map((cx, side) => (
            <g key={cx} transform={`translate(0, ${side === 1 ? 8 : 0})`}>
              {/* Chandbali Stud */}
              <circle cx={cx} cy="52" r="14" fill="url(#jhumkaGold)" />
              <circle cx={cx} cy="52" r="7" fill="#7a2632" />
              <circle cx={cx} cy="52" r="2.8" fill="#fffdf8" />
              {/* Bell Dome */}
              <path d={`M${cx - 24} 118 Q${cx} 62 ${cx + 24} 118 Z`} fill="url(#jhumkaGold)" />
              <path d={`M${cx - 16} 112 Q${cx} 76 ${cx + 16} 112 Z`} fill="#1e463a" opacity="0.9" />
              <line x1={cx - 18} y1="106" x2={cx + 18} y2="106" stroke="#f7dfa0" strokeWidth="2" />
              {/* Pearl Fringe */}
              {[-18, -9, 0, 9, 18].map((dx) => (
                <g key={dx}>
                  <line x1={cx + dx} y1="118" x2={cx + dx} y2="128" stroke="#bd8d34" strokeWidth="1.2" />
                  <circle cx={cx + dx} cy="131" r="3.4" fill="#fffdf8" stroke="#c99a3e" strokeWidth="0.7" />
                </g>
              ))}
            </g>
          ))}
        </svg>
      )}

      {variant === "oxidised-boho" && (
        <svg viewBox="0 0 260 220" className="h-4/5 w-4/5 drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]">
          <defs>
            <linearGradient id="oxGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e3e6eb" />
              <stop offset="50%" stopColor="#9aa1ad" />
              <stop offset="100%" stopColor="#525863" />
            </linearGradient>
          </defs>
          <path d="M54 58 Q130 132 206 58" fill="none" stroke="url(#oxGrad)" strokeWidth="15" strokeLinecap="round" />
          {/* Inset Boho Mirrors */}
          {[74, 96, 118, 142, 164, 186].map((x, idx) => {
            const y = 66 + Math.sin(((idx + 0.5) / 6) * Math.PI) * 28;
            return (
              <g key={x}>
                <circle cx={x} cy={y} r="7" fill="#d8e3ed" stroke="#474c54" strokeWidth="2" />
                <circle cx={x} cy={y + 15} r="3" fill="#cfd4dc" />
              </g>
            );
          })}
          {/* Crescent Center Pendant */}
          <path d="M98 118 A34 34 0 0 0 162 118 A28 22 0 0 1 98 118 Z" fill="url(#oxGrad)" />
          {[104, 117, 130, 143, 156].map((x, i) => (
            <g key={x}>
              <line x1={x} y1={146 + (i === 2 ? 4 : 0)} x2={x} y2="162" stroke="#b5bcc7" strokeWidth="1.5" />
              <circle cx={x} cy="166" r="4" fill="#d9dee6" />
            </g>
          ))}
        </svg>
      )}

      {variant === "antitarnish-daily" && (
        <svg viewBox="0 0 260 220" className="h-4/5 w-4/5 drop-shadow-[0_12px_16px_rgba(80,55,20,0.12)]">
          <defs>
            <linearGradient id="pvdGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fae4a8" />
              <stop offset="50%" stopColor="#d3a349" />
              <stop offset="100%" stopColor="#9b7021" />
            </linearGradient>
          </defs>
          {/* Minimalist Snake Chain */}
          <path d="M62 42 Q130 130 198 42" fill="none" stroke="url(#pvdGold)" strokeWidth="4.5" strokeLinecap="round" />
          {/* Layered Pendant Chain */}
          <path d="M54 42 Q130 175 206 42" fill="none" stroke="url(#pvdGold)" strokeWidth="1.8" />
          <circle cx="130" cy="116" r="10" fill="url(#pvdGold)" />
          <circle cx="130" cy="116" r="5" fill="#ffffff" />
          {/* Chunky Huggie Hoops */}
          <circle cx="88" cy="158" r="16" fill="none" stroke="url(#pvdGold)" strokeWidth="6" />
          <circle cx="172" cy="158" r="16" fill="none" stroke="url(#pvdGold)" strokeWidth="6" />
        </svg>
      )}

      {variant === "pearl-bangles" && (
        <svg viewBox="0 0 260 220" className="h-4/5 w-4/5 drop-shadow-[0_12px_18px_rgba(70,40,12,0.16)]">
          <defs>
            <linearGradient id="kadaGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f6dd96" />
              <stop offset="50%" stopColor="#c49336" />
              <stop offset="100%" stopColor="#825b19" />
            </linearGradient>
          </defs>
          {/* Stacked Bangles */}
          {[92, 114, 136].map((cy, idx) => (
            <g key={cy}>
              <ellipse
                cx="130"
                cy={cy}
                rx="64"
                ry="22"
                fill="none"
                stroke="url(#kadaGold)"
                strokeWidth={idx === 1 ? "11" : "6"}
              />
              {[-44, -22, 0, 22, 44].map((dx) => (
                <circle
                  key={dx}
                  cx={130 + dx}
                  cy={cy + 20 - Math.abs(dx) * 0.14}
                  r={idx === 1 ? "3.5" : "2.4"}
                  fill="#fffdf8"
                  stroke="#9c7021"
                  strokeWidth="0.6"
                />
              ))}
            </g>
          ))}
        </svg>
      )}

      {variant === "temple-haram" && (
        <svg viewBox="0 0 260 220" className="h-4/5 w-4/5 drop-shadow-[0_14px_22px_rgba(0,0,0,0.45)]">
          <defs>
            <linearGradient id="templeGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f0ca75" />
              <stop offset="50%" stopColor="#b9832b" />
              <stop offset="100%" stopColor="#6f4910" />
            </linearGradient>
          </defs>
          <path d="M58 38 Q130 165 202 38" fill="none" stroke="url(#templeGold)" strokeWidth="9" strokeLinecap="round" />
          {/* Temple Coin Motifs */}
          {Array.from({ length: 11 }).map((_, i) => {
            const t = i / 10;
            const x = 66 + t * 128;
            const y = 52 + Math.sin(t * Math.PI) * 58;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="6.5" fill="url(#templeGold)" stroke="#4c2f07" strokeWidth="0.8" />
                <circle cx={x} cy={y} r="2.2" fill="#991b2e" />
              </g>
            );
          })}
          {/* Grand Temple Medallion */}
          <circle cx="130" cy="144" r="24" fill="url(#templeGold)" />
          <circle cx="130" cy="144" r="15" fill="#7a2632" />
          <circle cx="130" cy="144" r="7" fill="#f0ca75" />
          <circle cx="130" cy="175" r="4.5" fill="#fffaf0" />
        </svg>
      )}
    </div>
  );
}
