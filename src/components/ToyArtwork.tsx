import type {ToyArtworkId, ToySwatch} from '../types';

interface ToyArtworkProps {
  artworkId: ToyArtworkId;
  palette: ToySwatch['palette'];
  className?: string;
  title?: string;
}

export function ToyArtwork({artworkId, palette, className = '', title}: ToyArtworkProps) {
  const {primary, secondary, accent, warm, light} = palette;

  const renderIllustration = () => {
    switch (artworkId) {
      case 'rainbow-arch':
        return (
          <g>
            <ellipse cx="200" cy="240" rx="126" ry="14" fill="#1F1E1C" opacity="0.08" />
            {/* Outer arch */}
            <path
              d="M84 236 A116 116 0 0 1 316 236 L292 236 A92 92 0 0 0 108 236 Z"
              fill={primary}
            />
            <path
              d="M108 236 A92 92 0 0 1 292 236 L270 236 A70 70 0 0 0 130 236 Z"
              fill={secondary}
            />
            <path
              d="M130 236 A70 70 0 0 1 270 236 L248 236 A48 48 0 0 0 152 236 Z"
              fill={warm}
            />
            <path
              d="M152 236 A48 48 0 0 1 248 236 L226 236 A26 26 0 0 0 174 236 Z"
              fill={accent}
            />
            <path
              d="M174 236 A26 26 0 0 1 226 236 L174 236 Z"
              fill={light}
            />
            {/* Wood grain highlight arc */}
            <path
              d="M100 218 A106 106 0 0 1 215 130"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.24"
            />
            {/* Wooden balance spheres beside arch */}
            <circle cx="316" cy="222" r="14" fill={warm} stroke={light} strokeWidth="0.7" />
            <circle cx="311" cy="217" r="4" fill="#FFFFFF" opacity="0.45" />
          </g>
        );

      case 'balance-train':
        return (
          <g>
            <ellipse cx="200" cy="240" rx="146" ry="12" fill="#1F1E1C" opacity="0.08" />
            {/* Pull cord */}
            <path
              d="M72 204 Q44 218 28 192"
              fill="none"
              stroke={light}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.55"
            />
            <circle cx="28" cy="192" r="6" fill={secondary} />
            {/* Couplers */}
            <rect x="164" y="210" width="22" height="5" rx="2.5" fill={secondary} />
            <rect x="252" y="210" width="22" height="5" rx="2.5" fill={secondary} />
            {/* Engine base */}
            <rect x="70" y="200" width="98" height="22" rx="6" fill={light} />
            {/* Engine cab */}
            <rect x="116" y="138" width="46" height="62" rx="5" fill={primary} />
            <rect x="128" y="150" width="22" height="20" rx="3" fill="#FAF7F2" opacity="0.92" />
            <rect x="110" y="130" width="58" height="10" rx="4" fill={secondary} />
            {/* Boiler */}
            <rect x="74" y="162" width="44" height="38" rx="6" fill={secondary} />
            <rect x="86" y="138" width="14" height="24" rx="3" fill={light} />
            <rect x="82" y="132" width="22" height="7" rx="3" fill={primary} />
            {/* Carriage 1 */}
            <rect x="182" y="200" width="74" height="22" rx="6" fill={light} />
            <rect x="192" y="168" width="26" height="32" rx="4" fill={warm} />
            <rect x="224" y="152" width="24" height="48" rx="4" fill={accent} />
            <circle cx="205" cy="156" r="11" fill={primary} />
            {/* Carriage 2 */}
            <rect x="270" y="200" width="74" height="22" rx="6" fill={light} />
            <rect x="278" y="176" width="58" height="24" rx="4" fill={secondary} />
            <polygon points="286,176 307,138 328,176" fill={primary} />
            {/* Wheels */}
            {[94, 146, 200, 238, 288, 326].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="226" r="15" fill="#2A2622" />
                <circle cx={cx} cy="226" r="10" fill={warm} />
                <circle cx={cx} cy="226" r="4" fill={secondary} />
              </g>
            ))}
          </g>
        );

      case 'nesting-blocks':
        return (
          <g>
            <ellipse cx="200" cy="242" rx="134" ry="12" fill="#1F1E1C" opacity="0.08" />
            {/* Wooden storage tray edge */}
            <rect x="78" y="218" width="244" height="20" rx="5" fill={warm} />
            <rect x="78" y="218" width="244" height="5" rx="2" fill={primary} opacity="0.35" />
            {/* Tall tower left */}
            <rect x="98" y="128" width="44" height="90" rx="4" fill={accent} />
            <polygon points="94,128 120,90 146,128" fill={primary} />
            {/* Center bridge */}
            <rect x="150" y="160" width="18" height="58" rx="3" fill={warm} />
            <rect x="226" y="160" width="18" height="58" rx="3" fill={warm} />
            <path
              d="M148 160 L246 160 L246 130 L214 130 A17 17 0 0 1 180 130 L148 130 Z"
              fill={secondary}
            />
            <circle cx="197" cy="116" r="16" fill={primary} />
            <circle cx="192" cy="111" r="4.5" fill="#FFFFFF" opacity="0.35" />
            {/* Small inner arch under bridge */}
            <rect x="176" y="190" width="42" height="28" rx="3" fill={light} />
            {/* Right stepped stack */}
            <rect x="252" y="176" width="52" height="42" rx="4" fill={primary} />
            <rect x="258" y="138" width="40" height="38" rx="4" fill={warm} />
            <rect x="266" y="110" width="24" height="28" rx="12" fill={accent} />
          </g>
        );

      case 'marble-track':
        return (
          <g>
            <ellipse cx="200" cy="242" rx="134" ry="12" fill="#1F1E1C" opacity="0.08" />
            {/* Base plate */}
            <rect x="86" y="220" width="228" height="16" rx="5" fill={warm} />
            {/* Support pillars */}
            <rect x="104" y="88" width="24" height="132" rx="4" fill={light} />
            <rect x="188" y="118" width="24" height="102" rx="4" fill={warm} />
            <rect x="272" y="148" width="24" height="72" rx="4" fill={accent} />
            {/* Angled gravity chutes */}
            <path d="M98 92 L214 128 L210 144 L94 108 Z" fill={primary} />
            <path d="M294 134 L178 172 L182 188 L298 150 Z" fill={secondary} />
            <path d="M102 182 L274 206 L272 220 L100 196 Z" fill={primary} opacity="0.92" />
            {/* Rolling spheres */}
            <circle cx="156" cy="100" r="12" fill={secondary} />
            <circle cx="152" cy="96" r="3.5" fill="#FFFFFF" opacity="0.45" />
            <circle cx="242" cy="143" r="12" fill={accent} />
            <circle cx="238" cy="139" r="3.5" fill="#FFFFFF" opacity="0.4" />
            <circle cx="222" cy="190" r="12" fill={warm} stroke={light} strokeWidth="1" />
            {/* Solid brass chime bell */}
            <path
              d="M276 200 C276 184 304 184 304 200 L308 216 L272 216 Z"
              fill={primary}
            />
            <circle cx="290" cy="182" r="5" fill={secondary} />
            <circle cx="290" cy="218" r="4.5" fill={light} />
          </g>
        );

      case 'solar-orrery':
        return (
          <g>
            <ellipse cx="200" cy="244" rx="112" ry="12" fill="#1F1E1C" opacity="0.09" />
            {/* Pedestal base */}
            <rect x="136" y="218" width="128" height="18" rx="6" fill={primary} />
            <rect x="164" y="198" width="72" height="22" rx="4" fill={warm} />
            {/* Geared base disc */}
            <ellipse cx="200" cy="196" rx="62" ry="11" fill={secondary} />
            {/* Central brass spindle */}
            <rect x="195" y="106" width="10" height="92" rx="3" fill={secondary} />
            {/* Sun */}
            <circle cx="200" cy="92" r="26" fill={secondary} />
            <circle cx="192" cy="84" r="7" fill="#FFFFFF" opacity="0.35" />
            {/* Orbital arms */}
            <path
              d="M200 132 L116 132 L116 112"
              fill="none"
              stroke={secondary}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M200 154 L294 154 L294 114"
              fill="none"
              stroke={secondary}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M200 172 L252 172 L252 136"
              fill="none"
              stroke={primary}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Planet 1 (left ringed) */}
            <ellipse
              cx="116"
              cy="104"
              rx="28"
              ry="7"
              fill="none"
              stroke={warm}
              strokeWidth="4"
              transform="rotate(-14 116 104)"
            />
            <circle cx="116" cy="104" r="15" fill={accent} />
            {/* Planet 2 (mid small) */}
            <circle cx="252" cy="128" r="10" fill={light} />
            {/* Planet 3 (right ochre) */}
            <circle cx="294" cy="102" r="19" fill={warm} stroke={primary} strokeWidth="0.7" />
            <path d="M279 98 Q294 106 310 95" fill="none" stroke={accent} strokeWidth="3" opacity="0.5" />
            {/* Hand crank */}
            <path d="M262 224 L292 224 L292 204" fill="none" stroke={secondary} strokeWidth="5" strokeLinecap="round" />
            <circle cx="292" cy="200" r="8" fill={primary} />
          </g>
        );

      case 'tangram-folio':
        return (
          <g>
            <ellipse cx="200" cy="242" rx="134" ry="12" fill="#1F1E1C" opacity="0.08" />
            {/* Open linen book folio */}
            <rect x="64" y="88" width="272" height="148" rx="10" fill={light} />
            <rect x="72" y="96" width="124" height="132" rx="5" fill={warm} />
            <rect x="204" y="96" width="124" height="132" rx="5" fill="#FAF7F2" />
            {/* Spine crease */}
            <rect x="196" y="92" width="8" height="140" fill="#1F1E1C" opacity="0.16" />
            {/* Left page challenge card */}
            <rect x="92" y="114" width="84" height="96" rx="4" fill="#FFFFFF" />
            <polygon points="134,128 164,174 104,174" fill={light} opacity="0.22" />
            <rect x="114" y="174" width="40" height="20" fill={light} opacity="0.22" />
            {/* Right page magnetic tangram composition */}
            <polygon points="222,120 310,120 266,164" fill={primary} />
            <polygon points="222,120 266,164 222,208" fill={secondary} />
            <polygon points="266,164 310,120 310,164" fill={accent} />
            <polygon points="266,164 288,186 266,208 244,186" fill={warm} stroke={light} strokeWidth="0.7" />
            <polygon points="288,186 310,164 310,208 266,208" fill={light} />
          </g>
        );

      case 'linen-bunny':
        return (
          <g>
            <ellipse cx="200" cy="242" rx="92" ry="12" fill="#1F1E1C" opacity="0.08" />
            {/* Floppy linen ears */}
            <path
              d="M174 128 C162 66 136 52 146 122 C148 134 162 142 174 128 Z"
              fill={primary}
              stroke={accent}
              strokeWidth="1"
            />
            <path
              d="M164 118 C156 80 144 74 150 116"
              fill={warm}
              opacity="0.7"
            />
            <path
              d="M226 128 C238 66 264 52 254 122 C252 134 238 142 226 128 Z"
              fill={primary}
              stroke={accent}
              strokeWidth="1"
            />
            <path
              d="M236 118 C244 80 256 74 250 116"
              fill={warm}
              opacity="0.7"
            />
            {/* Body */}
            <path
              d="M156 232 C146 196 164 164 200 164 C236 164 254 196 244 232 C232 242 168 242 156 232 Z"
              fill={primary}
              stroke={accent}
              strokeWidth="1"
            />
            {/* Arms */}
            <ellipse cx="152" cy="196" rx="14" ry="26" fill={primary} stroke={accent} strokeWidth="0.9" transform="rotate(20 152 196)" />
            <ellipse cx="248" cy="196" rx="14" ry="26" fill={primary} stroke={accent} strokeWidth="0.9" transform="rotate(-20 248 196)" />
            {/* Feet */}
            <ellipse cx="174" cy="232" rx="18" ry="10" fill={warm} stroke={accent} strokeWidth="0.8" />
            <ellipse cx="226" cy="232" rx="18" ry="10" fill={warm} stroke={accent} strokeWidth="0.8" />
            {/* Head */}
            <ellipse cx="200" cy="136" rx="40" ry="34" fill={primary} stroke={accent} strokeWidth="1" />
            {/* Stitched eyes & nose */}
            <path d="M181 133 Q186 129 191 133" fill="none" stroke={light} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M209 133 Q214 129 219 133" fill="none" stroke={light} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M196 142 L204 142 L200 147 Z" fill={secondary} />
            <path d="M200 147 Q194 154 189 150 M200 147 Q206 154 211 150" fill="none" stroke={light} strokeWidth="1.8" strokeLinecap="round" />
            {/* Muslin scarf */}
            <path
              d="M164 166 Q200 180 236 166 L232 180 Q200 194 168 180 Z"
              fill={secondary}
            />
            <path d="M214 176 L224 214 L208 212 L203 180 Z" fill={secondary} />
          </g>
        );

      case 'sensory-rings':
        return (
          <g>
            <ellipse cx="200" cy="238" rx="134" ry="12" fill="#1F1E1C" opacity="0.08" />
            {/* Ring 1: maple wood */}
            <circle cx="118" cy="164" r="46" fill="none" stroke={warm} strokeWidth="18" />
            <circle cx="118" cy="164" r="46" fill="none" stroke={light} strokeWidth="1" opacity="0.25" />
            {/* Ring 2: knit terracotta */}
            <circle cx="174" cy="136" r="44" fill="none" stroke={primary} strokeWidth="17" />
            <circle
              cx="174"
              cy="136"
              r="44"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeDasharray="4 6"
              opacity="0.35"
            />
            {/* Ring 3: brass chime */}
            <circle cx="228" cy="180" r="44" fill="none" stroke={secondary} strokeWidth="15" />
            {/* Ring 4: sage ribbed */}
            <circle cx="274" cy="136" r="42" fill="none" stroke={accent} strokeWidth="16" />
            {/* Linen bunny-ear crinkle tabs on top ring */}
            <path d="M162 92 C148 56 172 48 176 90 Z" fill={warm} stroke={light} strokeWidth="0.8" />
            <path d="M180 90 C192 54 212 60 192 94 Z" fill={warm} stroke={light} strokeWidth="0.8" />
            {/* Internal wooden beads */}
            <circle cx="268" cy="176" r="8" fill={warm} stroke={light} strokeWidth="0.8" />
            <circle cx="284" cy="172" r="6" fill={primary} />
          </g>
        );

      case 'cloud-mobile':
        return (
          <g>
            <ellipse cx="200" cy="248" rx="90" ry="9" fill="#1F1E1C" opacity="0.06" />
            {/* Hanging cords from ceiling */}
            <line x1="200" y1="24" x2="200" y2="54" stroke={light} strokeWidth="2" opacity="0.6" />
            <line x1="200" y1="54" x2="128" y2="96" stroke={light} strokeWidth="1.5" opacity="0.5" />
            <line x1="200" y1="54" x2="272" y2="96" stroke={light} strokeWidth="1.5" opacity="0.5" />
            <line x1="200" y1="54" x2="200" y2="108" stroke={light} strokeWidth="1.5" opacity="0.5" />
            {/* Brushed brass hoop */}
            <ellipse cx="200" cy="100" rx="76" ry="12" fill="none" stroke={accent} strokeWidth="5.5" />
            {/* Drop threads */}
            <line x1="146" y1="106" x2="146" y2="156" stroke={light} strokeWidth="1.3" opacity="0.55" />
            <line x1="200" y1="112" x2="200" y2="142" stroke={light} strokeWidth="1.3" opacity="0.55" />
            <line x1="254" y1="106" x2="254" y2="174" stroke={light} strokeWidth="1.3" opacity="0.55" />
            <line x1="176" y1="110" x2="176" y2="202" stroke={light} strokeWidth="1.3" opacity="0.5" />
            <line x1="226" y1="110" x2="226" y2="210" stroke={light} strokeWidth="1.3" opacity="0.5" />
            {/* Felt clouds */}
            <path
              d="M116 172 C116 160 128 154 138 158 C144 148 162 148 168 160 C178 160 182 172 174 180 L122 180 C118 179 116 176 116 172 Z"
              fill={primary}
              stroke={warm}
              strokeWidth="1.2"
            />
            <path
              d="M174 152 C174 142 184 136 194 140 C200 130 218 130 222 142 C230 142 234 152 228 158 L178 158 Z"
              fill="#FFFFFF"
              stroke={warm}
              strokeWidth="1.2"
            />
            <path
              d="M228 188 C228 178 238 172 248 176 C254 166 270 166 274 176 C284 176 286 188 278 194 L232 194 Z"
              fill={primary}
              stroke={warm}
              strokeWidth="1.2"
            />
            {/* Wool felt raindrops */}
            <path d="M176 198 C170 210 172 216 176 216 C180 216 182 210 176 198 Z" fill={secondary} />
            <path d="M226 206 C220 218 222 224 226 224 C230 224 232 218 226 206 Z" fill={accent} />
            <circle cx="200" cy="184" r="7" fill={secondary} opacity="0.85" />
          </g>
        );

      case 'toddler-gift-box':
        return (
          <g>
            <ellipse cx="200" cy="242" rx="134" ry="12" fill="#1F1E1C" opacity="0.09" />
            {/* Rigid keepsake box */}
            <rect x="86" y="138" width="228" height="98" rx="6" fill={warm} stroke={light} strokeWidth="0.9" />
            <rect x="86" y="138" width="228" height="14" rx="3" fill={primary} opacity="0.16" />
            {/* Peek-out toys inside */}
            <path
              d="M116 138 A54 54 0 0 1 224 138 L206 138 A36 36 0 0 0 134 138 Z"
              fill={primary}
            />
            <path
              d="M134 138 A36 36 0 0 1 206 138 L188 138 A18 18 0 0 0 152 138 Z"
              fill={accent}
            />
            {/* Bunny ears peeking out right */}
            <path d="M244 138 C236 90 256 80 260 138 Z" fill={secondary} stroke={light} strokeWidth="0.8" />
            <path d="M262 138 C264 90 286 84 278 138 Z" fill={secondary} stroke={light} strokeWidth="0.8" />
            {/* Cotton ribbon cross & gift tag */}
            <rect x="190" y="138" width="20" height="98" fill={primary} />
            <rect x="86" y="178" width="228" height="16" fill={primary} />
            <path
              d="M200 176 C174 158 158 178 186 184 Z"
              fill={primary}
              stroke="#FAF7F2"
              strokeWidth="1"
            />
            <path
              d="M200 176 C226 158 242 178 214 184 Z"
              fill={primary}
              stroke="#FAF7F2"
              strokeWidth="1"
            />
            {/* Kraft note card */}
            <rect x="218" y="156" width="52" height="32" rx="3" fill="#FAF7F2" transform="rotate(-8 244 172)" stroke={light} strokeWidth="0.7" />
            <line x1="226" y1="168" x2="258" y2="164" stroke={light} strokeWidth="1.5" opacity="0.45" />
            <line x1="228" y1="175" x2="252" y2="172" stroke={light} strokeWidth="1.5" opacity="0.45" />
          </g>
        );

      case 'explorer-bundle':
        return (
          <g>
            <ellipse cx="200" cy="242" rx="138" ry="12" fill="#1F1E1C" opacity="0.09" />
            {/* Architectural backdrop blocks */}
            <rect x="92" y="114" width="46" height="118" rx="4" fill={warm} />
            <rect x="148" y="88" width="38" height="144" rx="4" fill={accent} />
            <polygon points="144,88 167,58 190,88" fill={secondary} />
            <rect x="262" y="128" width="46" height="104" rx="4" fill={primary} />
            <circle cx="285" cy="112" r="16" fill={warm} />
            {/* Foreground mini locomotive */}
            <rect x="122" y="196" width="156" height="24" rx="6" fill={light} />
            <rect x="132" y="154" width="50" height="42" rx="5" fill={primary} />
            <rect x="144" y="164" width="24" height="18" rx="2.5" fill="#FAF7F2" />
            <rect x="182" y="166" width="48" height="30" rx="5" fill={secondary} />
            <rect x="198" y="142" width="14" height="24" rx="3" fill={light} />
            <rect x="234" y="170" width="36" height="26" rx="4" fill={warm} />
            {[148, 200, 252].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="224" r="14" fill="#2A2622" />
                <circle cx={cx} cy="224" r="8" fill={warm} />
              </g>
            ))}
          </g>
        );

      case 'studio-architect':
        return (
          <g>
            <ellipse cx="200" cy="242" rx="136" ry="12" fill="#1F1E1C" opacity="0.09" />
            {/* Crate back */}
            <rect x="82" y="160" width="236" height="74" rx="5" fill={warm} stroke={light} strokeWidth="0.9" />
            {/* Marble run ramp rising above */}
            <rect x="104" y="88" width="22" height="78" rx="3" fill={light} />
            <path d="M98 92 L248 134 L244 150 L94 108 Z" fill={primary} />
            <circle cx="172" cy="108" r="11" fill={secondary} />
            <circle cx="168" cy="104" r="3" fill="#FFFFFF" opacity="0.45" />
            {/* Tangram folio leaning right */}
            <rect x="220" y="96" width="82" height="106" rx="6" fill={accent} transform="rotate(8 261 149)" />
            <polygon points="236,120 282,126 254,162" fill={secondary} />
            <polygon points="236,120 254,162 228,160" fill={warm} />
            {/* Brass bell front */}
            <path d="M138 192 C138 176 164 176 164 192 L168 208 L134 208 Z" fill={primary} />
            <circle cx="151" cy="211" r="4" fill={light} />
            {/* Bundle tie ribbon */}
            <rect x="82" y="184" width="236" height="14" fill={secondary} opacity="0.88" />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 400 300"
      className={`h-full w-full ${className}`}
      role="img"
      aria-label={title || 'Aura toy illustration'}
    >
      <rect width="400" height="300" fill="#F2EDE4" />
      {/* Subtle studio horizon band */}
      <rect y="236" width="400" height="64" fill="#EBE4D8" />
      {renderIllustration()}
    </svg>
  );
}
