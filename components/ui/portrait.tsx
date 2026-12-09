/**
 * Hand-drawn cartoon portrait of Pichet, based on his own photo: short dark
 * hair swept up, calm expression, black zip polo with red details, sitting
 * against carved temple stone. Pure SVG (no photo, no metadata), in the same
 * toon style as the rest of the site: ink outlines and flat pastel fills.
 * Idle motion (blink, slow breath) is CSS only and is switched off by the
 * global reduced-motion rules, which leave it at its resting pose.
 */
export function Portrait({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 320 400"
        role="img"
        aria-labelledby="portrait-title"
        className="portrait block h-auto w-full"
      >
        <title id="portrait-title">
          Cartoon portrait of Hoeun Pichet: short dark hair, a calm look, and a black zip polo with
          red details, in front of carved temple stone.
        </title>
        <defs>
          <clipPath id="portrait-clip">
            <rect x="4" y="4" width="312" height="392" rx="26" />
          </clipPath>
        </defs>

        <g clipPath="url(#portrait-clip)">
          {/* Backdrop: sandstone blocks, a carved pilaster, a sugar palm and sky. */}
          <rect x="0" y="0" width="320" height="400" fill="#d9d1e6" />
          <rect x="236" y="0" width="84" height="230" fill="#bfe6ff" />
          <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
            <rect x="-4" y="-4" width="120" height="70" fill="#cbc2dc" />
            <rect x="116" y="-4" width="124" height="70" fill="#d9d1e6" />
            <rect x="-4" y="66" width="70" height="92" fill="#d9d1e6" />
            <rect x="182" y="66" width="58" height="92" fill="#cbc2dc" />
            <rect x="-4" y="158" width="86" height="90" fill="#cbc2dc" />
            <rect x="196" y="158" width="44" height="90" fill="#d9d1e6" />
            <rect x="-4" y="248" width="70" height="160" fill="#d9d1e6" />
            <rect x="240" y="230" width="84" height="178" fill="#cbc2dc" />
            {/* pilaster with vertical carving */}
            <rect x="66" y="66" width="116" height="182" fill="#e4ddef" />
            <rect x="80" y="80" width="88" height="154" fill="none" />
          </g>
          <g stroke="#a99dc0" strokeWidth="3" strokeLinecap="round">
            <line x1="96" y1="92" x2="96" y2="222" />
            <line x1="112" y1="92" x2="112" y2="222" />
            <line x1="136" y1="92" x2="136" y2="222" />
            <line x1="152" y1="92" x2="152" y2="222" />
          </g>
          {/* palm */}
          <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
            <path d="M282 230 C 280 180, 286 120, 290 70" fill="none" strokeWidth="7" />
            <path
              d="M282 230 C 280 180, 286 120, 290 70"
              fill="none"
              stroke="#c98e5a"
              strokeWidth="3"
            />
            <g fill="var(--c-mint)">
              <path d="M290 70 C 270 64, 252 70, 240 84 C 258 76, 276 76, 290 70 Z" />
              <path d="M290 70 C 276 52, 258 44, 244 46 C 262 54, 278 60, 290 70 Z" />
              <path d="M290 70 C 286 48, 276 32, 262 24 C 276 40, 284 54, 290 70 Z" />
              <path d="M290 70 C 296 48, 308 34, 324 28 C 310 44, 300 56, 290 70 Z" />
              <path d="M290 70 C 308 62, 322 64, 330 74 C 316 70, 302 70, 290 70 Z" />
            </g>
          </g>

          <g className="portrait-body">
            {/* torso: black zip polo */}
            <path
              d="M40 410 C 44 352, 62 318, 112 300 L 136 290 L 184 290 L 208 300 C 258 318, 276 352, 280 410 Z"
              fill="#1d1d29"
              stroke="var(--ink)"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* white shoulder stripes */}
            <path d="M74 330 L 104 302 L 112 312 L 86 342 Z" fill="#f6f3e8" />
            <path d="M246 330 L 216 302 L 208 312 L 234 342 Z" fill="#f6f3e8" />
            {/* neck */}
            <path
              d="M140 262 L 140 288 Q 160 300 180 288 L 180 262 Z"
              fill="#d99f78"
              stroke="var(--ink)"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* collar */}
            <g stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" fill="#1d1d29">
              <path d="M134 282 L 160 300 L 146 318 L 122 296 Z" />
              <path d="M186 282 L 160 300 L 174 318 L 198 296 Z" />
            </g>
            {/* zip */}
            <line x1="160" y1="300" x2="160" y2="352" stroke="#cfd3dc" strokeWidth="3" />
            <rect
              x="156"
              y="346"
              width="8"
              height="12"
              rx="2"
              fill="#cfd3dc"
              stroke="var(--ink)"
              strokeWidth="1.5"
            />
            {/* chest emblems and red graffiti print */}
            <circle cx="206" cy="336" r="11" fill="none" stroke="#ff5a4e" strokeWidth="3" />
            <circle cx="206" cy="336" r="4" fill="#ff5a4e" />
            <path d="M104 344 l6 -14 l6 8 l6 -8 l6 14 Z" fill="#ff5a4e" />
            <path
              d="M96 384 c 10 -14 20 6 30 -6 s 16 -10 24 2 s 18 -12 28 -2 s 16 -8 30 2"
              fill="none"
              stroke="#ff5a4e"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>

          <g className="portrait-head" transform="translate(0 26)">
            {/* ears */}
            <g fill="#e9b48f" stroke="var(--ink)" strokeWidth="4">
              <ellipse cx="108" cy="188" rx="10" ry="16" />
              <ellipse cx="212" cy="188" rx="10" ry="16" />
            </g>
            {/* face */}
            <path
              d="M110 150 C 106 212, 126 246, 160 252 C 194 246, 214 212, 210 150 C 206 120, 114 120, 110 150 Z"
              fill="#e9b48f"
              stroke="var(--ink)"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* hair: short faded sides, textured top swept up and back */}
            <path
              d="M110 172 C 106 150, 108 134, 116 122 C 112 100, 128 80, 150 76 C 162 64, 192 66, 204 80 C 218 92, 220 116, 214 132 C 216 146, 214 160, 210 172 C 206 156, 202 146, 196 140 Q 190 124 180 132 Q 170 120 160 130 Q 150 120 140 130 Q 132 124 126 140 C 116 150, 112 160, 110 172 Z"
              fill="#211c2e"
              stroke="var(--ink)"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <g fill="none" stroke="#4d4668" strokeWidth="3" strokeLinecap="round">
              <path d="M138 100 C 150 86, 172 82, 190 92" />
              <path d="M132 116 C 146 104, 166 100, 182 106" />
              <path d="M160 88 C 170 80, 186 80, 198 88" />
            </g>
            {/* brows */}
            <g fill="none" stroke="#211c2e" strokeWidth="5" strokeLinecap="round">
              <path d="M126 168 Q 139 162 152 166" />
              <path d="M168 166 Q 181 162 194 168" />
            </g>
            {/* eyes: open, calm, slightly hooded */}
            <g className="portrait-eyes">
              <path d="M128 185 Q 140 177 152 185 Q 140 192 128 185 Z" fill="#fdfbf3" />
              <path d="M168 185 Q 180 177 192 185 Q 180 192 168 185 Z" fill="#fdfbf3" />
              <circle cx="141" cy="185" r="5" fill="#1c1a33" />
              <circle cx="179" cy="185" r="5" fill="#1c1a33" />
              <circle cx="143" cy="183" r="1.6" fill="#fdfbf3" />
              <circle cx="181" cy="183" r="1.6" fill="#fdfbf3" />
              <g fill="none" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round">
                <path d="M126 184 Q 140 175 154 183" />
                <path d="M166 183 Q 180 175 194 184" />
              </g>
            </g>
            {/* nose, mouth, cheeks */}
            <path
              d="M161 192 Q 156 208 163 212"
              fill="none"
              stroke="#b9805e"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M148 226 Q 160 232 172 226"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <g fill="var(--c-coral)" opacity="0.35">
              <ellipse cx="130" cy="210" rx="10" ry="6" />
              <ellipse cx="190" cy="210" rx="10" ry="6" />
            </g>
          </g>
        </g>
        <rect
          x="4"
          y="4"
          width="312"
          height="392"
          rx="26"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="4"
        />
      </svg>
    </figure>
  );
}
