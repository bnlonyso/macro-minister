import React from "react";
const range = (n) => Array.from({ length: n }, (_, i) => i);
function Tower({ x, y, w, color, tilt = 0 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill={color} d={`M0 0L${w} ${tilt}V400H0Z`} />
      <path
        fill="#003f52"
        opacity=".28"
        d={`M${w * 0.68} ${tilt * 0.68}L${w} ${tilt}V400H${w * 0.68}Z`}
      />
      {range(6).map((i) => (
        <path
          key={i}
          d={`M${4 + (i * w) / 7} ${5 + (tilt * i) / 7}V350`}
          stroke="white"
          opacity=".38"
          strokeWidth="2"
        />
      ))}
    </g>
  );
}
function Coin({ x, y, s, a }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <ellipse cy="5" rx="32" ry="34" fill="#d98a20" />
      <ellipse
        rx="32"
        ry="34"
        fill="url(#gold)"
        stroke="#ffef9c"
        strokeWidth="2"
      />
      <ellipse
        rx="25"
        ry="27"
        fill="#ffb737"
        stroke="#ffea83"
        strokeWidth="3"
      />
      <path
        d="M-12 -14H12M-12 -6H12M0 -6V16"
        stroke="#e18718"
        strokeWidth="5"
      />
      <path
        d="M-12 -16H12M-12 -8H12M0 -8V14"
        stroke="#fff5aa"
        strokeWidth="5"
      />
    </g>
  );
}
export default function City() {
  return (
    <svg aria-hidden="true" className="city" viewBox="0 0 600 420">
      <defs>
        <linearGradient id="gold" x2=".4" y2="1">
          <stop stopColor="#fff8aa" />
          <stop offset=".48" stopColor="#ffce42" />
          <stop offset="1" stopColor="#ed9121" />
        </linearGradient>
        <linearGradient id="glass" x2="1" y2=".2">
          <stop stopColor="#148588" />
          <stop offset=".55" stopColor="#edfff8" />
          <stop offset="1" stopColor="#138887" />
        </linearGradient>
      </defs>
      <circle cx="335" cy="246" r="176" fill="#fffef0" opacity=".8" />
      {[
        [60, 151],
        [404, 104],
        [218, 216],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={`translate(${x} ${y})`}
          fill="white"
          opacity=".85"
          d="M0 0Q3 -13 23 -12C27 -46 77 -45 80 -16Q108 -20 113 0Z"
        />
      ))}
      <path
        fill="#a4e5d7"
        d="M10 368L146 262L176 275L237 227L310 295L455 176L489 204L550 136L610 183V430H0Z"
      />
      <path
        fill="#67cbbd"
        d="M0 405L180 304L239 318L419 229L458 247L600 173V420H0Z"
      />
      <path
        d="M35 323Q135 198 240 192T539 50"
        fill="none"
        stroke="#06977e"
        strokeDasharray="6 9"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M520 53L545 42L540 69"
        fill="none"
        stroke="#06977e"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Tower x={141} y={278} w={45} color="#4fbdae" tilt={-16} />
      <Tower x={184} y={239} w={45} color="#1c9e98" tilt={18} />
      <Tower x={384} y={253} w={48} color="#44b9b0" tilt={-19} />
      <Tower x={451} y={185} w={53} color="#198f91" tilt={27} />
      <Tower x={506} y={248} w={52} color="#076978" tilt={-23} />
      <g transform="translate(306 0)">
        <path fill="url(#glass)" d="M-46 158Q-8 231 -27 363H27Q8 231 46 158Z" />
        <circle cy="136" r="45" fill="url(#gold)" />
        <ellipse
          cx="-15"
          cy="112"
          rx="17"
          ry="7"
          transform="rotate(-28 -15 112)"
          fill="#fffac7"
          opacity=".8"
        />
        {range(13).map((i) => (
          <path
            key={i}
            d={`M${(i - 6) * 9} 130 Q${(i - 6) * 4} 206 ${(6 - i) * 3} 240 L${(6 - i) * 6} 366`}
            fill="none"
            stroke={i % 2 ? "#d5fff0" : "#ffffff"}
            strokeWidth="3.6"
          />
        ))}
        {[177, 187, 200, 217, 239, 260, 283, 307, 332].map((y, i) => (
          <ellipse
            key={y}
            cy={y}
            rx={[39, 35, 30, 25, 20, 21, 24, 27, 30][i]}
            ry="4"
            fill="none"
            stroke="#63b5ac"
            strokeWidth="2"
          />
        ))}
        <path d="M-56 373L-36 344H36L56 373" fill="#f7fff3" />
      </g>
      <Tower x={225} y={314} w={37} color="#117679" />
      <Tower x={356} y={300} w={40} color="#067578" />
      {range(3).map((i) => (
        <g
          key={i}
          transform={`translate(0 ${i * 24})`}
          fill={["#32b99d", "#078c7e", "#04616a"][i]}
        >
          {range(24).map((j) => (
            <circle
              key={j}
              cx={95 + j * 24}
              cy={385 + 27 * Math.sin(j * 0.25 + 1) - j * 1.2}
              r={19 + ((j * 7) % 16)}
            />
          ))}
          <path d="M60 425Q140 396 260 386T610 316V440Z" />
        </g>
      ))}
      <Coin x={131} y={212} s={0.86} a={-20} />
      <Coin x={415} y={152} s={0.62} a={17} />
      <Coin x={485} y={307} s={1.15} a={14} />
      {[
        [204, 98],
        [86, 277],
        [550, 198],
        [378, 64],
        [162, 178],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={`translate(${x} ${y})`}
          d="M0 -11Q1 -1 9 0Q1 1 0 11Q-1 1 -9 0Q-1 -1 0 -11"
          fill="#079d86"
        />
      ))}
    </svg>
  );
}
