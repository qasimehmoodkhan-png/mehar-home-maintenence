const NAVY = "#13386F";
const AMBER = "#E8A33D";

const PHONE_PATH =
  "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z";

type Props = {
  variant?: "full" | "emblem";
  className?: string;
};

export default function MeharLogo({ variant = "full", className = "" }: Props) {
  if (variant === "emblem") {
    return (
      <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Mehar Home Maintenance emblem">
        <circle cx="100" cy="100" r="97" fill="#ffffff" />
        <circle cx="100" cy="100" r="95" fill="none" stroke={AMBER} strokeWidth="5" />
        <circle cx="100" cy="100" r="84" fill="none" stroke={NAVY} strokeWidth="11" />
        {/* screwdriver */}
        <g transform="rotate(-28 48 58)">
          <rect x="43" y="32" width="10" height="26" rx="4" fill={NAVY} />
          <rect x="46.5" y="58" width="3" height="24" fill={NAVY} />
        </g>
        {/* bolt */}
        <path d="M74 28 L58 60 L69 60 L56 90 L86 52 L74 52 Z" fill={AMBER} />
        {/* roof */}
        <path d="M26 82 L100 22 L174 82 L156 82 L100 36 L44 82 Z" fill={NAVY} />
        <path d="M62 82 L100 51 L138 82" fill="none" stroke={AMBER} strokeWidth="5" />
        {/* windows */}
        <rect x="88" y="58" width="11" height="11" fill={NAVY} />
        <rect x="102" y="58" width="11" height="11" fill={NAVY} />
        <rect x="88" y="72" width="11" height="11" fill={NAVY} />
        <rect x="102" y="72" width="11" height="11" fill={NAVY} />
        {/* wrench */}
        <g transform="rotate(28 152 58)">
          <circle cx="152" cy="42" r="12" fill={NAVY} />
          <rect x="148" y="27" width="8" height="17" fill="#ffffff" />
          <rect x="148" y="50" width="8" height="34" rx="4" fill={NAVY} />
        </g>
        {/* base line */}
        <path d="M30 108 Q100 92 170 108" fill="none" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1000 1000" className={className} role="img" aria-label="Mehar Home Maintenance — One Call, All Solutions, Islamabad">
      <defs>
        <clipPath id="meharCircle">
          <circle cx="500" cy="500" r="466" />
        </clipPath>
      </defs>

      {/* Rings */}
      <circle cx="500" cy="500" r="497" fill="#ffffff" />
      <circle cx="500" cy="500" r="492" fill="none" stroke={AMBER} strokeWidth="9" />
      <circle cx="500" cy="500" r="466" fill="none" stroke={NAVY} strokeWidth="26" />

      <g clipPath="url(#meharCircle)">
        {/* Screwdriver */}
        <g transform="rotate(-30 245 225)">
          <rect x="228" y="115" width="34" height="95" rx="14" fill={NAVY} />
          <rect x="240" y="210" width="10" height="95" fill={NAVY} />
        </g>

        {/* Lightning bolt */}
        <path d="M352 105 L282 238 L325 238 L272 358 L398 208 L350 208 Z" fill={AMBER} />

        {/* Roof */}
        <path d="M128 335 L500 62 L872 335 L806 335 L500 112 L194 335 Z" fill={NAVY} />
        <path d="M300 335 L500 186 L700 335" fill="none" stroke={AMBER} strokeWidth="13" />

        {/* Windows */}
        <rect x="442" y="212" width="52" height="52" fill={NAVY} />
        <rect x="506" y="212" width="52" height="52" fill={NAVY} />
        <rect x="442" y="276" width="52" height="52" fill={NAVY} />
        <rect x="506" y="276" width="52" height="52" fill={NAVY} />

        {/* Wrench */}
        <g transform="rotate(30 760 225)">
          <circle cx="760" cy="150" r="46" fill={NAVY} />
          <rect x="744" y="92" width="32" height="66" fill="#ffffff" />
          <rect x="744" y="185" width="32" height="130" rx="16" fill={NAVY} />
        </g>

        {/* Base swoosh under house */}
        <path d="M140 352 Q500 300 860 352" fill="none" stroke={NAVY} strokeWidth="10" strokeLinecap="round" />

        {/* MEHAR */}
        <text x="500" y="478" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="158" letterSpacing="10" fill={NAVY}>
          MEHAR
        </text>

        {/* HOME MAINTENANCE */}
        <line x1="150" y1="520" x2="252" y2="520" stroke={NAVY} strokeWidth="7" strokeLinecap="round" />
        <line x1="748" y1="520" x2="850" y2="520" stroke={NAVY} strokeWidth="7" strokeLinecap="round" />
        <text x="500" y="537" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="56" letterSpacing="10" fill={AMBER}>
          HOME MAINTENANCE
        </text>

        {/* Service icon circles */}
        {/* 1 Electrician */}
        <circle cx="172" cy="648" r="58" fill={NAVY} />
        <path d="M182 612 L156 656 L172 656 L152 690 L198 640 L180 640 Z" fill="#ffffff" />
        {/* 2 AC Repair */}
        <circle cx="304" cy="648" r="58" fill="#1B8A9B" />
        <rect x="272" y="626" width="64" height="30" rx="7" fill="#ffffff" />
        <rect x="282" y="664" width="6" height="14" rx="3" fill="#ffffff" />
        <rect x="301" y="664" width="6" height="18" rx="3" fill="#ffffff" />
        <rect x="320" y="664" width="6" height="14" rx="3" fill="#ffffff" />
        {/* 3 Plumbing */}
        <circle cx="436" cy="648" r="58" fill="#1D5FA8" />
        <rect x="404" y="640" width="46" height="16" rx="5" fill="#ffffff" />
        <rect x="418" y="620" width="16" height="14" rx="4" fill="#ffffff" />
        <path d="M450 640 h14 v18 a7 7 0 0 1 -14 0 Z" fill="#ffffff" />
        <circle cx="457" cy="674" r="7" fill="#ffffff" />
        {/* 4 CCTV */}
        <circle cx="568" cy="648" r="58" fill="#262626" />
        <g transform="rotate(-18 568 640)">
          <rect x="536" y="624" width="56" height="26" rx="8" fill="#ffffff" />
          <circle cx="546" cy="637" r="7" fill="#262626" />
        </g>
        <rect x="562" y="656" width="10" height="16" fill="#ffffff" />
        <rect x="550" y="670" width="34" height="8" rx="4" fill="#ffffff" />
        {/* 5 AC Sale */}
        <circle cx="700" cy="648" r="58" fill={NAVY} />
        <rect x="668" y="626" width="64" height="34" rx="7" fill="#ffffff" />
        <g stroke={NAVY} strokeWidth="4" strokeLinecap="round">
          <line x1="700" y1="632" x2="700" y2="654" />
          <line x1="690" y1="637" x2="710" y2="649" />
          <line x1="710" y1="637" x2="690" y2="649" />
        </g>
        {/* 6 Purchase */}
        <circle cx="832" cy="648" r="58" fill="#1E7A3C" />
        <path d="M806 626 h10 l8 30 h34 l8 -22 h-46" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="824" cy="670" r="6" fill="#ffffff" />
        <circle cx="850" cy="670" r="6" fill="#ffffff" />

        {/* Dividers */}
        {[238, 370, 502, 634, 766].map((x) => (
          <line key={x} x1={x} y1="600" x2={x} y2="696" stroke={NAVY} strokeWidth="3" />
        ))}

        {/* Labels */}
        {[
          ["ELECTRICIAN", 172],
          ["AC REPAIR", 304],
          ["PLUMBING", 436],
          ["CCTV", 568],
          ["AC SALE", 700],
          ["PURCHASE", 832],
        ].map(([label, x]) => (
          <text key={label as string} x={x as number} y="736" textAnchor="middle" fontFamily="Outfit, Arial, sans-serif" fontWeight="700" fontSize="24" letterSpacing="1" fill={NAVY}>
            {label}
          </text>
        ))}

        {/* Contact bar */}
        <rect x="148" y="766" width="704" height="92" rx="46" fill={NAVY} stroke={AMBER} strokeWidth="6" />
        <circle cx="212" cy="812" r="31" fill={AMBER} />
        <path d={PHONE_PATH} transform="translate(198 798) scale(1.15)" fill="#ffffff" />
        <text x="262" y="828" fontFamily="Outfit, Arial, sans-serif" fontWeight="800" fontSize="46" fill="#ffffff">
          +92 316 7085236
        </text>
        <line x1="602" y1="786" x2="602" y2="838" stroke="#ffffff" strokeWidth="4" />
        <circle cx="648" cy="812" r="30" fill="#25D366" />
        <path d="M648 794 a18 18 0 1 0 9 33.6 l6 2.4 -2 -6.2 A18 18 0 0 0 648 794 Z" fill="#ffffff" />
        <path d={PHONE_PATH} transform="translate(638.5 802.5) scale(0.8)" fill="#25D366" />
        <text x="692" y="806" fontFamily="Outfit, Arial, sans-serif" fontWeight="800" fontSize="23" fill="#ffffff">
          WHATSAPP
        </text>
        <text x="692" y="832" fontFamily="Outfit, Arial, sans-serif" fontWeight="800" fontSize="23" fill="#ffffff">
          SAME NUMBER
        </text>

        {/* Taglines */}
        <text x="500" y="902" textAnchor="middle" fontFamily="Outfit, Arial, sans-serif" fontWeight="800" fontSize="36" letterSpacing="4" fill={NAVY}>
          ONE CALL <tspan fill={AMBER}>•</tspan> ALL SOLUTIONS
        </text>
        <line x1="252" y1="936" x2="312" y2="936" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
        <line x1="688" y1="936" x2="748" y2="936" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
        <text x="500" y="946" textAnchor="middle" fontFamily="Outfit, Arial, sans-serif" fontWeight="800" fontSize="30" letterSpacing="4" fill={AMBER}>
          WE CARE FOR YOUR HOME
        </text>

        {/* Bottom Islamabad band */}
        <path d="M120 962 Q500 1030 880 962 L880 1010 L120 1010 Z" fill={NAVY} />
        <circle cx="352" cy="986" r="24" fill={AMBER} />
        <path d="M352 972 a9 9 0 0 1 9 9 c0 7 -9 15 -9 15 s-9 -8 -9 -15 a9 9 0 0 1 9 -9 Z" fill="#ffffff" />
        <circle cx="352" cy="981" r="3.5" fill={AMBER} />
        <text x="540" y="997" textAnchor="middle" fontFamily="Outfit, Arial, sans-serif" fontWeight="800" fontSize="38" letterSpacing="6" fill="#ffffff">
          ISLAMABAD
        </text>
      </g>
    </svg>
  );
}
