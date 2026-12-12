import React from 'react';

function CartoonGear({
  outerRadius,
  innerRadius,
  teeth,
  fill,
  shade,
}: {
  outerRadius: number;
  innerRadius: number;
  teeth: number;
  fill: string;
  shade: string;
}) {
  const points: string[] = [];
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const baseAngle = i * step;
    const a1 = baseAngle - step * 0.24;
    const a2 = baseAngle - step * 0.14;
    const a3 = baseAngle + step * 0.14;
    const a4 = baseAngle + step * 0.24;

    points.push(`${(Math.cos(a1) * innerRadius).toFixed(2)},${(Math.sin(a1) * innerRadius).toFixed(2)}`);
    points.push(`${(Math.cos(a2) * outerRadius).toFixed(2)},${(Math.sin(a2) * outerRadius).toFixed(2)}`);
    points.push(`${(Math.cos(a3) * outerRadius).toFixed(2)},${(Math.sin(a3) * outerRadius).toFixed(2)}`);
    points.push(`${(Math.cos(a4) * innerRadius).toFixed(2)},${(Math.sin(a4) * innerRadius).toFixed(2)}`);
  }

  return (
    <g>
      <polygon
        points={points.join(' ')}
        fill={fill}
        stroke="#14284B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle
        cx="0"
        cy="0"
        r={innerRadius * 0.62}
        fill={shade}
        stroke="#14284B"
        strokeWidth="3"
      />
      <circle
        cx="0"
        cy="0"
        r={innerRadius * 0.28}
        fill="#F4FAFF"
        stroke="#14284B"
        strokeWidth="3"
      />
    </g>
  );
}

function CartoonStar({ size = 16, fill = '#FFB82E' }: { size?: number; fill?: string }) {
  const s = size;
  const i = size * 0.34;
  const d = `M 0 ${-s} Q 0 ${-i} ${s} 0 Q 0 ${i} 0 ${s} Q 0 ${i} ${-s} 0 Q 0 ${-i} 0 ${-s} Z`;
  return (
    <path
      d={d}
      fill={fill}
      stroke="#14284B"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
  );
}

export const VeyloHeroIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-[700px] mx-auto select-none" data-testid="hero-illustration">
      <svg
        viewBox="0 0 760 520"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Cartoon illustration of the Veylo blue bird mascot wearing builder goggles, tightening bolts on a rocket-powered CRM dashboard while clouds drift, gears spin, stars twinkle, and rocket smoke puffs rise."
      >
        {/* Soft Sky Backdrop Circle & Orbital Ring */}
        <circle cx="385" cy="268" r="224" fill="#DCEEFF" />
        <circle
          cx="385"
          cy="268"
          r="242"
          fill="none"
          stroke="#B3D9FF"
          strokeWidth="3"
          strokeDasharray="10 12"
          strokeLinecap="round"
        />

        {/* Twinkling Cartoon Stars */}
        <g transform="translate(178, 96)">
          <g className="anim-star-1" style={{ transformOrigin: '0 0' }}>
            <CartoonStar size={17} fill="#FFB82E" />
          </g>
        </g>
        <g transform="translate(618, 128)">
          <g className="anim-star-2" style={{ transformOrigin: '0 0' }}>
            <CartoonStar size={15} fill="#FFB82E" />
          </g>
        </g>
        <g transform="translate(115, 224)">
          <g className="anim-star-3" style={{ transformOrigin: '0 0' }}>
            <CartoonStar size={13} fill="#7CC7FF" />
          </g>
        </g>
        <g transform="translate(642, 326)">
          <g className="anim-star-1" style={{ transformOrigin: '0 0' }}>
            <CartoonStar size={16} fill="#FFB82E" />
          </g>
        </g>
        <circle cx="242" cy="70" r="4.5" fill="#2B9BFF" opacity="0.7" />
        <circle cx="576" cy="78" r="5" fill="#FF6B4A" opacity="0.65" />
        <circle cx="655" cy="245" r="4" fill="#2B9BFF" opacity="0.65" />

        {/* Drifting Fluffy Cartoon Clouds */}
        <g className="anim-cloud-slow">
          <g transform="translate(68, 118)">
            <path
              d="M 18 42 L 106 42 C 118 42 126 33 126 22 C 126 11 117 3 106 4 C 102 -8 90 -16 76 -16 C 63 -16 52 -9 48 2 C 44 -2 38 -4 32 -4 C 19 -4 9 6 9 19 C 9 20 9 21 9 22 C 3 24 0 29 0 34 C 0 39 8 42 18 42 Z"
              fill="#FFFFFF"
              stroke="#14284B"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M 16 35 L 110 35"
              stroke="#D8ECFF"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        </g>

        <g className="anim-cloud-fast">
          <g transform="translate(534, 72)">
            <path
              d="M 14 34 L 88 34 C 98 34 105 27 105 18 C 105 9 97 2 88 3 C 84 -7 74 -13 62 -13 C 51 -13 42 -7 39 2 C 35 -1 30 -3 25 -3 C 14 -3 6 5 6 16 C 2 18 0 22 0 26 C 0 31 6 34 14 34 Z"
              fill="#FFFFFF"
              stroke="#14284B"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M 14 28 L 90 28"
              stroke="#D8ECFF"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </g>
        </g>

        <g className="anim-cloud-slow">
          <g transform="translate(62, 336)">
            <path
              d="M 12 28 L 72 28 C 80 28 86 22 86 15 C 86 8 80 2 72 3 C 68 -5 60 -10 51 -10 C 42 -10 34 -5 32 2 C 29 -1 25 -2 21 -2 C 12 -2 5 5 5 13 C 2 15 0 18 0 21 C 0 25 5 28 12 28 Z"
              fill="#FFFFFF"
              stroke="#14284B"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Spinning Interlocking Gears Behind Rocket */}
        <g transform="translate(534, 174)">
          <g className="anim-gear-cw" style={{ transformOrigin: '0 0' }}>
            <CartoonGear outerRadius={46} innerRadius={35} teeth={8} fill="#96C2EE" shade="#73A7DF" />
          </g>
        </g>

        <g transform="translate(604, 198)">
          <g className="anim-gear-ccw" style={{ transformOrigin: '0 0' }}>
            <CartoonGear outerRadius={32} innerRadius={23} teeth={6} fill="#FFB82E" shade="#F09A14" />
          </g>
        </g>

        <g transform="translate(362, 186)">
          <g className="anim-gear-ccw" style={{ transformOrigin: '0 0' }}>
            <CartoonGear outerRadius={31} innerRadius={22} teeth={6} fill="#22C58B" shade="#17A572" />
          </g>
        </g>

        {/* Ground Shadow & Launch Platform Base */}
        <ellipse cx="385" cy="462" rx="236" ry="20" fill="#BFDDFB" />

        {/* Rocket Smoke Puffs Billowing Upward Around Thruster */}
        <g transform="translate(414, 412)">
          <g className="anim-smoke-1" style={{ transformOrigin: '0 0' }}>
            <circle cx="0" cy="0" r="15" fill="#FFFFFF" stroke="#14284B" strokeWidth="3" />
            <circle cx="-11" cy="4" r="10" fill="#FFFFFF" stroke="#14284B" strokeWidth="2.8" />
          </g>
        </g>
        <g transform="translate(516, 412)">
          <g className="anim-smoke-2" style={{ transformOrigin: '0 0' }}>
            <circle cx="0" cy="0" r="15" fill="#FFFFFF" stroke="#14284B" strokeWidth="3" />
            <circle cx="11" cy="4" r="10" fill="#FFFFFF" stroke="#14284B" strokeWidth="2.8" />
          </g>
        </g>
        <g transform="translate(402, 424)">
          <g className="anim-smoke-3" style={{ transformOrigin: '0 0' }}>
            <circle cx="0" cy="0" r="13" fill="#EAF4FF" stroke="#14284B" strokeWidth="2.8" />
          </g>
        </g>

        {/* Rocket / CRM Dashboard Assembly */}
        <g className="anim-rocket-hum">
          {/* Thruster Flame */}
          <g transform="translate(465, 408)">
            <g className="anim-flame-flicker" style={{ transformOrigin: '0 0' }}>
              <path
                d="M -18 0 Q -20 28 0 42 Q 20 28 18 0 Z"
                fill="#FF6B4A"
                stroke="#14284B"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path
                d="M -9 0 Q -10 17 0 26 Q 10 17 9 0 Z"
                fill="#FFD147"
              />
            </g>
          </g>

          {/* Left & Right Rocket Fins */}
          <path
            d="M 380 318 C 340 330 326 368 332 406 L 388 386 Z"
            fill="#FF6B4A"
            stroke="#14284B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M 550 318 C 590 330 604 368 598 406 L 542 386 Z"
            fill="#FF6B4A"
            stroke="#14284B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Thruster Bell */}
          <path
            d="M 432 390 L 498 390 L 508 412 L 422 412 Z"
            fill="#647A96"
            stroke="#14284B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Main Rocket Hull */}
          <path
            d="M 384 148 C 384 96 420 56 465 44 C 510 56 546 96 546 148 L 546 366 C 546 382 534 394 518 394 L 412 394 C 396 394 384 382 384 366 Z"
            fill="#FFFFFF"
            stroke="#14284B"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />

          {/* Subtle Right Hull Shading */}
          <path
            d="M 516 144 L 543 144 L 543 366 C 543 380 532 391 518 391 L 504 391 C 512 383 516 372 516 360 Z"
            fill="#E7F2FD"
          />

          {/* Coral Rocket Nose Cone */}
          <path
            d="M 387 138 C 396 90 426 56 465 44 C 504 56 534 90 543 138 Z"
            fill="#FF6B4A"
            stroke="#14284B"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          {/* Nose Gloss Highlight */}
          <path
            d="M 424 88 C 414 102 409 114 407 125"
            fill="none"
            stroke="#FFA38E"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Rocket Antenna Spire */}
          <line x1="465" y1="44" x2="465" y2="24" stroke="#14284B" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="465" cy="20" r="7" fill="#FFB82E" stroke="#14284B" strokeWidth="3" />

          {/* CRM Dashboard Panel Embedded on Rocket */}
          <rect
            x="402"
            y="162"
            width="126"
            height="172"
            rx="16"
            fill="#F3F9FF"
            stroke="#14284B"
            strokeWidth="3.5"
          />
          {/* Dashboard Header Bar */}
          <rect
            x="402"
            y="162"
            width="126"
            height="32"
            rx="14"
            fill="#2B9BFF"
            stroke="#14284B"
            strokeWidth="3.5"
          />
          <circle cx="420" cy="178" r="5" fill="#FFFFFF" />
          <rect x="432" y="174" width="52" height="8" rx="4" fill="#BCE1FF" />
          <circle cx="508" cy="178" r="6" fill="#22C58B" stroke="#14284B" strokeWidth="2.2" />

          {/* Mini CRM Contact Row */}
          <rect x="414" y="206" width="102" height="28" rx="8" fill="#FFFFFF" stroke="#B9D6F2" strokeWidth="2.2" />
          <circle cx="428" cy="220" r="7" fill="#FFB82E" stroke="#14284B" strokeWidth="2" />
          <rect x="441" y="215" width="44" height="5" rx="2.5" fill="#14284B" opacity="0.75" />
          <rect x="441" y="223" width="28" height="4" rx="2" fill="#8FB0D1" />
          <path d="M 498 220 L 502 224 L 509 216" fill="none" stroke="#22C58B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* Animated CRM Chart Bars */}
          <rect x="414" y="244" width="102" height="48" rx="8" fill="#FFFFFF" stroke="#B9D6F2" strokeWidth="2.2" />
          <g transform="translate(428, 284)">
            <rect className="anim-chart-1" x="0" y="-22" width="12" height="22" rx="4" fill="#2B9BFF" style={{ transformOrigin: '0 0' }} />
          </g>
          <g transform="translate(448, 284)">
            <rect className="anim-chart-2" x="0" y="-30" width="12" height="30" rx="4" fill="#22C58B" style={{ transformOrigin: '0 0' }} />
          </g>
          <g transform="translate(468, 284)">
            <rect className="anim-chart-1" x="0" y="-26" width="12" height="26" rx="4" fill="#FFB82E" style={{ transformOrigin: '0 0' }} />
          </g>
          <g transform="translate(488, 284)">
            <rect className="anim-chart-2" x="0" y="-34" width="12" height="34" rx="4" fill="#FF6B4A" style={{ transformOrigin: '0 0' }} />
          </g>

          {/* CRM Switches Row */}
          <rect x="414" y="302" width="46" height="20" rx="10" fill="#22C58B" stroke="#14284B" strokeWidth="2.4" />
          <circle cx="449" cy="312" r="6" fill="#FFFFFF" stroke="#14284B" strokeWidth="2" />
          <rect x="470" y="302" width="46" height="20" rx="10" fill="#FFB82E" stroke="#14284B" strokeWidth="2.4" />
          <circle cx="505" cy="312" r="6" fill="#FFFFFF" stroke="#14284B" strokeWidth="2" />

          {/* Decorative Corner Rivets */}
          <circle cx="402" cy="356" r="4.5" fill="#94B8DC" stroke="#14284B" strokeWidth="2.2" />
          <circle cx="528" cy="356" r="4.5" fill="#94B8DC" stroke="#14284B" strokeWidth="2.2" />
          <circle cx="465" cy="374" r="5" fill="#94B8DC" stroke="#14284B" strokeWidth="2.2" />

          {/* Tiny Helper Blue Bird Crew Member Flipping Switch */}
          <g transform="translate(570, 290)">
            <g className="anim-helper-bob" style={{ transformOrigin: '0 0' }}>
              {/* Little Bird Feet */}
              <path d="M -8 24 L -12 31 M 8 24 L 12 31" stroke="#FF9F1C" strokeWidth="3.2" strokeLinecap="round" />
              {/* Little Body */}
              <circle cx="0" cy="4" r="21" fill="#2B9BFF" stroke="#14284B" strokeWidth="3.2" />
              <ellipse cx="-2" cy="9" rx="12" ry="11" fill="#9AD6FF" />
              {/* Little Hard Hat */}
              <path d="M -18 -8 C -18 -24 18 -24 18 -8 Z" fill="#FFB82E" stroke="#14284B" strokeWidth="3" />
              <rect x="-22" y="-10" width="44" height="6" rx="3" fill="#FFD263" stroke="#14284B" strokeWidth="2.8" />
              {/* Eyes & Beak */}
              <circle cx="-8" cy="-1" r="3" fill="#14284B" />
              <circle cx="6" cy="-1" r="3" fill="#14284B" />
              <path d="M -13 4 L -23 7 L -13 11 Z" fill="#FF9F1C" stroke="#14284B" strokeWidth="2.4" strokeLinejoin="round" />
              {/* Helper Wing */}
              <ellipse cx="15" cy="8" rx="9" ry="13" transform="rotate(-18 15 8)" fill="#0D7AE6" stroke="#14284B" strokeWidth="2.8" />
            </g>
          </g>
        </g>

        {/* Builder Toolbox / Step Crate on Left */}
        <g transform="translate(172, 384)">
          <rect
            x="0"
            y="0"
            width="138"
            height="68"
            rx="12"
            fill="#FFB82E"
            stroke="#14284B"
            strokeWidth="3.8"
          />
          <rect
            x="0"
            y="0"
            width="138"
            height="20"
            rx="10"
            fill="#FFD15C"
            stroke="#14284B"
            strokeWidth="3.8"
          />
          <rect x="48" y="29" width="42" height="10" rx="5" fill="#14284B" />
          <line x1="16" y1="34" x2="36" y2="34" stroke="#E08E0B" strokeWidth="4" strokeLinecap="round" />
          <line x1="102" y1="34" x2="122" y2="34" stroke="#E08E0B" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Main Veylo Blue Bird Mascot with Builder Goggles */}
        <g className="anim-bird-bob">
          {/* Bird Legs & Feet on Crate */}
          <path d="M 222 364 L 222 384 M 222 384 L 210 386 M 222 384 L 234 386" stroke="#FF9F1C" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 262 364 L 262 384 M 262 384 L 250 386 M 262 384 L 274 386" stroke="#FF9F1C" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Tail Feathers */}
          <path
            d="M 184 316 L 146 300 C 141 310 144 322 156 328 L 144 336 C 146 346 158 350 174 344 Z"
            fill="#0D7AE6"
            stroke="#14284B"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />

          {/* Plump Bird Body */}
          <ellipse
            cx="244"
            cy="304"
            rx="66"
            ry="68"
            fill="#2B9BFF"
            stroke="#14284B"
            strokeWidth="3.8"
          />

          {/* Soft Light Blue Belly */}
          <ellipse cx="256" cy="322" rx="42" ry="42" fill="#9AD6FF" />

          {/* Head Feather Tuft */}
          <path
            d="M 226 238 C 218 214 234 206 242 226 C 246 206 264 208 260 232 Z"
            fill="#2B9BFF"
            stroke="#14284B"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />

          {/* Left Waving Wing */}
          <g transform="translate(186, 298)">
            <g className="anim-wing-wave" style={{ transformOrigin: '0 0' }}>
              <path
                d="M 4 -8 C -26 -24 -42 -2 -26 20 C -14 34 4 24 8 8 Z"
                fill="#0D7AE6"
                stroke="#14284B"
                strokeWidth="3.6"
                strokeLinejoin="round"
              />
            </g>
          </g>

          {/* Rosy Cheek Blush */}
          <ellipse cx="225" cy="296" rx="10" ry="6" fill="#FF8FA3" opacity="0.85" />

          {/* Builder Goggle Strap */}
          <path
            d="M 182 266 Q 244 252 306 266"
            fill="none"
            stroke="#14284B"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Left & Right Goggle Frames */}
          <circle cx="229" cy="264" r="24" fill="#FFB82E" stroke="#14284B" strokeWidth="3.6" />
          <circle cx="277" cy="264" r="24" fill="#FFB82E" stroke="#14284B" strokeWidth="3.6" />
          {/* Goggle Nose Bridge */}
          <rect x="247" y="259" width="12" height="10" rx="4" fill="#D98E04" stroke="#14284B" strokeWidth="3" />

          {/* Goggle Lenses */}
          <circle cx="229" cy="264" r="17" fill="#E6F7FF" stroke="#14284B" strokeWidth="2.8" />
          <circle cx="277" cy="264" r="17" fill="#E6F7FF" stroke="#14284B" strokeWidth="2.8" />

          {/* Happy Bird Eyes Inside Goggles */}
          <circle cx="232" cy="264" r="7.5" fill="#14284B" />
          <circle cx="234.5" cy="261" r="2.6" fill="#FFFFFF" />
          <circle cx="280" cy="264" r="7.5" fill="#14284B" />
          <circle cx="282.5" cy="261" r="2.6" fill="#FFFFFF" />

          {/* Diagonal Goggle Glass Reflections */}
          <path d="M 218 256 L 226 248" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.9" />
          <path d="M 266 256 L 274 248" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.9" />

          {/* Happy Smiling Beak */}
          <path
            d="M 250 284 L 296 294 L 252 308 Q 244 296 250 284 Z"
            fill="#FF9F1C"
            stroke="#14284B"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M 255 296 Q 272 301 285 295"
            fill="none"
            stroke="#14284B"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>

        {/* Hero Bolt on Rocket Flank & Rotating Cartoon Wrench Held by Bird */}
        <g transform="translate(384, 336)">
          {/* Wrench Rotating Around Exact Bolt Center (0,0) */}
          <g className="anim-wrench-turn" style={{ transformOrigin: '0 0' }}>
            {/* Wrench Handle & Open-End Jaw */}
            <path
              d="M -14 -9 L -92 -18 C -101 -19 -107 -12 -106 -3 C -105 5 -98 11 -90 10 L -14 8 C -8 16 4 19 13 13 L 4 5 L 4 -5 L 13 -13 C 4 -19 -8 -16 -14 -9 Z"
              fill="#D4E2F1"
              stroke="#14284B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <line x1="-86" y1="-5" x2="-30" y2="-1" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />

            {/* Bird's Right Wing Gripping the Wrench Handle */}
            <ellipse
              cx="-72"
              cy="-6"
              rx="22"
              ry="14"
              transform="rotate(-10 -72 -6)"
              fill="#0D7AE6"
              stroke="#14284B"
              strokeWidth="3.6"
            />
          </g>

          {/* Chunky Hex Bolt on Rocket Panel (Static Center Anchor) */}
          <polygon
            points="0,-11 10,-5.5 10,5.5 0,11 -10,5.5 -10,-5.5"
            fill="#FFB82E"
            stroke="#14284B"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="0" r="3.5" fill="#14284B" />
        </g>
      </svg>
    </div>
  );
};
