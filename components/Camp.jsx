import React from 'react'

// A 480×300 stage. Keep the centre of the clearing free for the fire or table.
function Pine({ x, y, size, shade }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse rx="24" ry="6" fill="#062f3888" />
      <path d="M-5 0l2-46h6L6 0z" fill="#693c34" />
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={`translate(0 ${-16 - i * 20}) scale(${1 - 0.15 * i})`}
        >
          <path
            d="M-34 -3L0 -58 34 -3 9 5 -14 4Z"
            fill={shade ? '#135653' : '#207364'}
          />
          <path d="M0 -58L34 -3 9 5Z" fill={shade ? '#0b4449' : '#155351'} />
          <path
            d="M0 -58L-34 -3 -12 -7Z"
            fill={shade ? '#206b5d' : '#42916e'}
          />
        </g>
      ))}
    </g>
  )
}
function Fire() {
  return (
    <g transform="translate(240 185)">
      <ellipse className="fireHalo" rx="107" ry="70" fill="url(#firelit)" />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * Math.PI) / 6
        return (
          <g
            key={i}
            transform={`translate(${41 * Math.cos(angle)} ${15 * Math.sin(angle)})`}
          >
            <path d="M-10 -2L-5 -9 6 -8 10 -2 7 4 -7 4Z" fill="#5b4948" />
            <path
              d="M-10 -2L-5 -9 6 -8 10 -2 -3 0Z"
              fill={i % 2 ? '#eeab77' : '#bc8965'}
            />
          </g>
        )
      })}
      {[-22, 22].map((n) => (
        <g key={n} transform={`rotate(${n})`}>
          <rect x="-34" y="-10" width="68" height="12" rx="5" fill="#703b27" />
          <path d="M-27 -7H27" stroke="#b25d2d" strokeWidth="3" />
          <ellipse cx="-30" cy="-4" rx="4" ry="6" fill="#f4b05a" />
        </g>
      ))}
      <g className="fireTongue">
        <path
          d="M0 -4C-39 -7 -28 -34 -19 -44L-13 -29C-3 -39 -12 -52 3 -68C1 -47 20 -43 15 -28L24 -39C32 -14 19 -5 0 -4"
          fill="#ff7034"
        />
        <path
          d="M0 -5Q-20 -9 -15 -32L-9 -25Q2 -33 0 -50Q26 -15 9 -8Z"
          fill="#ffca47"
        />
        <path d="M-7 -8Q-10 -16 2 -31Q4 -20 9 -16L6 -7Z" fill="#fff6b1" />
      </g>
      {[
        [-20, -51],
        [16, -57],
        [2, -67],
        [-13, -36],
        [26, -34],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={(i % 2) + 1}
          fill="#ffe592"
          className="campEmber"
          style={{ animationDelay: -i * 0.31 + 's' }}
        />
      ))}
    </g>
  )
}
function Table() {
  return (
    <g transform="translate(240 174)">
      <ellipse rx="71" ry="32" fill="#4f241e88" />
      <rect x="-58" y="-18" width="116" height="44" rx="13" fill="#6e3624" />
      <rect
        x="-62"
        y="-24"
        width="124"
        height="42"
        rx="10"
        fill="#c7773a"
        stroke="#e9a35a"
        strokeWidth="4"
      />
      <path d="M-27 -16L25 -13 20 11 -33 6Z" fill="#fff1c1" />
      <path
        d="M-27 3Q-16 -13 3 -5T15 5"
        stroke="#97603a"
        strokeDasharray="3 3"
        strokeWidth="2"
        fill="none"
      />
      <circle cx="41" cy="-12" r="26" fill="url(#firelit)" />
      <rect x="36" y="-24" width="10" height="17" fill="#fff1be" />
      <path d="M41 -24q-7 -2 0 -14q8 9 0 14" fill="#ffb845" />
    </g>
  )
}
export const Scenery = React.memo(function Scenery({ hall }) {
  return (
    <svg
      className="campBackdrop"
      viewBox="0 0 480 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="coveSky" x2="0" y2="1">
          <stop stopColor="#162857" />
          <stop offset=".58" stopColor="#665790" />
          <stop offset="1" stopColor="#fc9b7e" />
        </linearGradient>
        <linearGradient id="coveWater" x2="0" y2="1">
          <stop stopColor="#429899" />
          <stop offset="1" stopColor="#195c68" />
        </linearGradient>
        <radialGradient id="sandGlow">
          <stop stopColor="#ffb151" />
          <stop offset=".47" stopColor="#bc874b" />
          <stop offset="1" stopColor="#5e5941" />
        </radialGradient>
        <radialGradient id="firelit">
          <stop stopColor="#fff396" />
          <stop offset=".4" stopColor="#ff9a2c" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffab29" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="98" fill="url(#coveSky)" />
      {Array.from({ length: 39 }, (_, i) => (
        <circle
          key={i}
          fill="#fff8cb"
          cx={(i * 119) % 480}
          cy={(i * i * 13) % 67}
          r={i % 5 === 0 ? 1.6 : 0.85}
        />
      ))}
      <path d="M310 13a16 16 0 1 0 17 23a17 17 0 0 1-17-23" fill="#fff3b8" />
      <path
        d="M0 93L72 55L85 62L152 37L193 72L212 65L255 96L302 75L333 86L399 48L480 81V103H0"
        fill="#525587"
      />
      <path
        d="M130 91L152 37L193 72L212 65L255 96ZM333 86L399 48L365 91"
        fill="#746d9a"
      />
      <rect y="93" width="480" height="84" fill="url(#coveWater)" />
      <path
        d="M0 97L127 72L206 92L164 99H0M480 97L418 68L335 95L370 98H480"
        fill="#1c515b"
      />
      {Array.from({ length: 22 }, (_, n) => (
        <rect
          x={(n * 67) % 475}
          y={95 + ((n * 7) % 30)}
          width={(n % 3) * 13 + 8}
          height="2"
          rx="1"
          fill="#b9edd87a"
          key={n}
        />
      ))}
      <path d="M228 92H273L262 99H240Z" fill="#613e44" />
      <path d="M249 91V53L230 88ZM252 91V61L269 88Z" fill="#ffebbd" />
      <path d="M249 54V46L265 50Z" fill="#fe774b" />
      <path
        d="M0 91L104 109 192 119 300 124 404 96 480 113V300H0Z"
        fill="#1a5754"
      />
      <path d="M0 150L115 121 231 136 388 113 480 177V300H0Z" fill="#377260" />
      <path
        d="M0 213L41 147 114 133 243 125 389 132 469 174 480 234 424 271 323 280 196 293 62 267Z"
        fill="url(#sandGlow)"
      />
      {[
        [104, 131, 0.79],
        [387, 123, 0.89],
        [67, 140, 1.16],
        [427, 134, 1.4],
        [9, 179, 2],
        [470, 188, 1.66],
      ].map(([x, y, size], i) => (
        <Pine key={x} {...{ x, y, size }} shade={i % 2} />
      ))}
      {hall ? (
        <g>
          <path
            d="M0 0H480V23H0ZM0 0H48V300H0ZM432 0H480V300H432Z"
            fill="#744434"
          />
          <path d="M0 121H480V300H0Z" fill="#965534" />
          {Array.from({ length: 9 }, (_, j) => (
            <path
              key={j}
              stroke="#b67547"
              strokeWidth="15"
              d={`M0 ${130 + 20 * j}H480`}
            />
          ))}
        </g>
      ) : null}
      <path
        d="M0 0Q70 52 175 0M335 0Q407 46 480 0"
        stroke="#1d3348"
        strokeWidth="3"
        fill="none"
      />
      {[
        [18, 11],
        [52, 24],
        [86, 26],
        [122, 20],
        [153, 11],
        [358, 12],
        [391, 22],
        [423, 22],
        [457, 13],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y + 4} r="16" fill="url(#firelit)" opacity=".65" />
          <circle cx={x} cy={y + 4} r="3.7" fill="#ffed9a" />
        </g>
      ))}
      {Array.from({ length: 28 }, (_, i) => (
        <path
          key={i}
          d={`M${(i * 97) % 466} ${168 + ((i * 49) % 128)}l-2 -4 9 -2 6 4 -6 2Z`}
          fill={i % 2 ? '#3d342b42' : '#fadb8a47'}
        />
      ))}
      {hall ? <Table /> : <Fire />}
      <path
        d="M0 226L48 269 93 260 158 288 243 281 333 290 383 271 418 277 480 231V300H0"
        fill="#174f45"
      />
      {Array.from({ length: 24 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${i * 20} ${(i < 4 || i > 20 ? 259 : 291) + ((i * 13) % 15)})`}
        >
          <path
            d="M0 13L-15 -8 -2 -1 4 -21 11 -4 25 -12 12 12Z"
            fill={i % 2 ? '#2a7c57' : '#226451'}
          />
          {i % 3 === 0 && <circle r="3" fill="#ffbe65" />}
        </g>
      ))}
    </svg>
  )
})
