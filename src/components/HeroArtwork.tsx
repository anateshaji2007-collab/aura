export function HeroArtwork() {
  return (
    <div className="warm-paper-stage relative overflow-hidden rounded-[20px] border border-[#E3DCD0] aspect-[4/3] w-full">
      <svg
        viewBox="0 0 720 540"
        className="h-full w-full"
        role="img"
        aria-label="Collection of Aura wooden arches, stacked blocks, a linen bunny, and a brass marble chime on a sunlit studio table"
      >
        <defs>
          <linearGradient id="auraSunRay" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="auraTable" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6DCCD" />
            <stop offset="100%" stopColor="#DDD1BE" />
          </linearGradient>
          <linearGradient id="brassSphere" x1="0.25" y1="0.2" x2="0.85" y2="0.9">
            <stop offset="0%" stopColor="#D8BD82" />
            <stop offset="55%" stopColor="#9A7B3E" />
            <stop offset="100%" stopColor="#6D5424" />
          </linearGradient>
        </defs>

        {/* Soft architectural window light */}
        <polygon points="0,0 440,0 260,390 0,390" fill="url(#auraSunRay)" />
        {/* Warm recessed alcove circle */}
        <circle cx="370" cy="248" r="196" fill="#EBE3D5" opacity="0.72" />

        {/* Wooden play table surface */}
        <rect x="0" y="388" width="720" height="152" fill="url(#auraTable)" />
        <line x1="0" y1="388" x2="720" y2="388" stroke="#CDBEAA" strokeWidth="1.5" />

        {/* Soft table contact shadows */}
        <ellipse cx="328" cy="400" rx="194" ry="18" fill="#1F1E1C" opacity="0.09" />
        <ellipse cx="556" cy="406" rx="82" ry="14" fill="#1F1E1C" opacity="0.08" />
        <ellipse cx="144" cy="410" rx="64" ry="12" fill="#1F1E1C" opacity="0.08" />

        {/* Hanging felt cloud accent in upper right */}
        <g>
          <line x1="560" y1="0" x2="560" y2="74" stroke="#6B655C" strokeWidth="1.5" opacity="0.45" />
          <line x1="560" y1="74" x2="512" y2="128" stroke="#6B655C" strokeWidth="1.2" opacity="0.4" />
          <line x1="560" y1="74" x2="608" y2="128" stroke="#6B655C" strokeWidth="1.2" opacity="0.4" />
          <path
            d="M472 146 C472 132 486 124 498 130 C506 116 528 116 536 132 C548 132 554 146 544 156 L478 156 Z"
            fill="#FAF7F2"
            stroke="#DFD6C7"
            strokeWidth="1.5"
          />
          <circle cx="608" cy="134" r="14" fill="url(#brassSphere)" />
        </g>

        {/* Centerpiece Solis Nesting Arch */}
        <g>
          <path
            d="M150 396 A178 178 0 0 1 506 396 L468 396 A140 140 0 0 0 188 396 Z"
            fill="#B85A3A"
          />
          <path
            d="M188 396 A140 140 0 0 1 468 396 L432 396 A104 104 0 0 0 224 396 Z"
            fill="#C9985A"
          />
          <path
            d="M224 396 A104 104 0 0 1 432 396 L396 396 A68 68 0 0 0 260 396 Z"
            fill="#E3D4BC"
          />
          <path
            d="M260 396 A68 68 0 0 1 396 396 L362 396 A34 34 0 0 0 294 396 Z"
            fill="#5D7059"
          />
          <path d="M294 396 A34 34 0 0 1 362 396 Z" fill="#3B352F" />
          {/* Gentle wood rim highlight */}
          <path
            d="M174 366 A160 160 0 0 1 344 238"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.22"
          />
        </g>

        {/* Left Atelier architectural stack */}
        <g>
          <rect x="86" y="294" width="70" height="114" rx="8" fill="#5D7059" />
          <polygon points="80,294 121,232 162,294" fill="#9A7B3E" />
          <circle cx="174" cy="390" r="24" fill="#D5BFA2" stroke="#8C7355" strokeWidth="1" />
          <circle cx="166" cy="382" r="6" fill="#FFFFFF" opacity="0.4" />
        </g>

        {/* Right Milo organic linen bunny */}
        <g>
          <path
            d="M528 286 C512 204 478 188 492 276 C496 292 514 300 528 286 Z"
            fill="#D9CBB7"
            stroke="#9B8A74"
            strokeWidth="1.2"
          />
          <path
            d="M584 286 C600 204 634 188 620 276 C616 292 598 300 584 286 Z"
            fill="#D9CBB7"
            stroke="#9B8A74"
            strokeWidth="1.2"
          />
          <path
            d="M506 404 C494 358 518 320 556 320 C594 320 618 358 606 404 Z"
            fill="#D9CBB7"
            stroke="#9B8A74"
            strokeWidth="1.2"
          />
          <ellipse cx="556" cy="292" rx="46" ry="38" fill="#D9CBB7" stroke="#9B8A74" strokeWidth="1.2" />
          <path d="M534 288 Q540 283 546 288" fill="none" stroke="#3B352F" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M566 288 Q572 283 578 288" fill="none" stroke="#3B352F" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M551 300 L561 300 L556 306 Z" fill="#B85A3A" />
          <path d="M518 324 Q556 340 594 324 L590 342 Q556 356 522 342 Z" fill="#B85A3A" />
          <path d="M572 336 L584 384 L564 382 L558 340 Z" fill="#B85A3A" />
        </g>

        {/* Brass chime sphere foreground center-left */}
        <circle cx="328" cy="406" r="24" fill="url(#brassSphere)" />
        <circle cx="320" cy="397" r="6" fill="#FFFFFF" opacity="0.48" />

        {/* Subtle tactile caption tag painted bottom left inside artwork frame */}
        <text
          x="36"
          y="494"
          fill="#544F47"
          fontSize="14"
          fontFamily="DM Sans, system-ui, sans-serif"
          letterSpacing="0.02em"
        >
          FSC beechwood · Zero-VOC plant oils · GOTS organic linen
        </text>
      </svg>
    </div>
  );
}
