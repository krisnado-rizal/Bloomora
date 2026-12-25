// Generated from components/crew/Lagoon.jsx by npm run build.
function ReefFish({ blue = false }) {
  const bright = blue ? "#94f4ee" : "#ffd275";
  const body = blue ? "#3bbddd" : "#ff963e";
  const dark = blue ? "#247aa8" : "#e25a2d";
  return /* @__PURE__ */ BloomoraUI.h("g", null, /* @__PURE__ */ BloomoraUI.h("g", { className: "reefTail" }, /* @__PURE__ */ BloomoraUI.h("path", { d: "M17 14 3 5 1 10 4 17 1 24 4 28 18 19Z", fill: body }), /* @__PURE__ */ BloomoraUI.h("path", { d: "M4 17 17 16 4 28 1 24Z", fill: dark }), /* @__PURE__ */ BloomoraUI.h("path", { d: "M3 5 17 14 6 12Z", fill: bright })), /* @__PURE__ */ BloomoraUI.h("path", { d: "M23 9 31 1 41 4 45 10 34 15Z", fill: dark }), /* @__PURE__ */ BloomoraUI.h("path", { d: "M31 23 35 32 44 24Z", fill: dark }), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      d: "M12 16 23 7 38 5 49 9 56 17 50 24 35 28 22 24 12 19Z",
      fill: body
    }
  ), /* @__PURE__ */ BloomoraUI.h("path", { d: "M12 16 23 7 38 5 49 9 31 11Z", fill: bright }), /* @__PURE__ */ BloomoraUI.h("path", { d: "M12 19 30 19 50 24 35 28 22 24Z", fill: dark }), /* @__PURE__ */ BloomoraUI.h("path", { d: "M30 19 56 17 50 24Z", fill: bright, opacity: ".68" }), blue ? /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      d: "M23 7 27 6 23 14 26 25 21 23 19 15Z M34 6 39 5 34 14 37 27 32 27 29 14Z",
      fill: "#145a82"
    }
  ) : /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      d: "M20 10 25 7 22 16 25 25 19 23 17 16Z M36 5 42 6 38 15 41 26 35 28 31 16Z",
      fill: "#fff5d5"
    }
  ), /* @__PURE__ */ BloomoraUI.h("path", { d: "M36 17 25 16 28 22 33 22Z", fill: dark }), /* @__PURE__ */ BloomoraUI.h("path", { d: "M36 17 25 16 28 19Z", fill: bright }), /* @__PURE__ */ BloomoraUI.h("circle", { cx: "46.5", cy: "14", r: "3.4", fill: "#fff7da" }), /* @__PURE__ */ BloomoraUI.h("circle", { cx: "47", cy: "14", r: "2.45", fill: "#103953" }), /* @__PURE__ */ BloomoraUI.h("circle", { cx: "47.8", cy: "13", r: ".86", fill: "white" }));
}
function KelpFan({ x, y, scale = 1, deep = false }) {
  const edge = deep ? "#0f6370" : "#229977";
  const blade = deep ? "#218589" : "#58c895";
  return /* @__PURE__ */ BloomoraUI.h("g", { transform: `translate(${x} ${y}) scale(${scale})` }, /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      fill: edge,
      d: "M-4 0 -20 -16 -26 -34 -14 -26 -6 -14 -7 -36 -3 -47 3 -58 6 -41 2 -21 12 -35 22 -39 17 -24 6 -13 5 -4Z"
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      fill: blade,
      d: "M-4 -2 -26 -34 -14 -26Z M0 -4 -3 -47 3 -58 0 -30Z M4 -8 12 -35 22 -39Z"
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      fill: deep ? "#195c6a" : "#158575",
      d: "M-2 0 -12 -10 -15 -24 0 -10 7 -20 19 -26 13 -11 6 -1Z"
    }
  ));
}
function ReefRocks({ right = false }) {
  return /* @__PURE__ */ BloomoraUI.h("g", { transform: right ? "translate(400 4) scale(-1 1)" : "translate(0 0)" }, /* @__PURE__ */ BloomoraUI.h(KelpFan, { x: 3, y: 103, scale: 1.36, deep: true }), /* @__PURE__ */ BloomoraUI.h(KelpFan, { x: 32, y: 111, scale: 0.88, deep: true }), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      d: "M0 82 22 91 39 99 55 98 70 111 98 116 115 130H0Z",
      fill: "#194d64"
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      d: "M0 82 22 91 27 99 9 105 0 97Z M31 107 39 99 55 98 70 111 49 108Z M70 111 98 116 103 122 77 120Z",
      fill: "#347682"
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      d: "M0 99 9 105 37 111 43 130H0Z M53 108 70 111 98 130H55Z",
      fill: "#116277"
    }
  ), /* @__PURE__ */ BloomoraUI.h(KelpFan, { x: 9, y: 121, scale: 0.94 }), /* @__PURE__ */ BloomoraUI.h(KelpFan, { x: right ? 63 : 72, y: 121, scale: right ? 0.68 : 0.48 }), /* @__PURE__ */ BloomoraUI.h(
    "g",
    {
      transform: right ? "translate(27 106) scale(.83)" : "translate(28 111)"
    },
    /* @__PURE__ */ BloomoraUI.h(
      "path",
      {
        fill: "#e47455",
        d: "M0 7 1 -6 -7 -10 -10 -19 -6 -21 -2 -14 3 -12 2 -25 6 -28 9 -24 8 -15 15 -18 17 -25 21 -24 20 -15 10 -10 7 -7 15 -7 22 -11 25 -8 19 -2 8 0 6 8Z"
      }
    ),
    /* @__PURE__ */ BloomoraUI.h(
      "path",
      {
        d: "M4 3 6 -22 M6 -14 17 -18 M4 -9 -5 -13 M6 -4 17 -5",
        fill: "none",
        stroke: "#ffad73",
        strokeWidth: "2"
      }
    )
  ), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      d: "M0 119 19 110 37 115 48 109 65 120 88 125 132 126 147 131H0Z",
      fill: "#103e56"
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      d: "M0 119 19 110 37 115 25 119 9 120Z M37 115 48 109 65 120 51 116Z",
      fill: "#257080"
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      d: "M0 122 29 121 45 130H0Z M48 123 62 118 82 126 88 132H53Z",
      fill: "#1b5269"
    }
  ));
}
function HarborLagoon() {
  return /* @__PURE__ */ BloomoraUI.h("div", { className: "lagoon", "aria-hidden": "true" }, /* @__PURE__ */ BloomoraUI.h(
    "svg",
    {
      className: "seaLight",
      viewBox: "0 0 400 330",
      preserveAspectRatio: "none",
      focusable: "false"
    },
    /* @__PURE__ */ BloomoraUI.h("defs", null, /* @__PURE__ */ BloomoraUI.h("linearGradient", { id: "sunWater", x2: "0%", y2: "100%" }, /* @__PURE__ */ BloomoraUI.h("stop", { stopColor: "#aafff7", stopOpacity: "0" }), /* @__PURE__ */ BloomoraUI.h("stop", { offset: ".38", stopColor: "#9aefdc", stopOpacity: ".14" }), /* @__PURE__ */ BloomoraUI.h("stop", { offset: "1", stopColor: "#8affef", stopOpacity: "0" })), /* @__PURE__ */ BloomoraUI.h("g", { id: "tinyFish", fill: "#073c5b" }, /* @__PURE__ */ BloomoraUI.h("path", { d: "M0 0 6 3 14 0 22 1 27 4 19 7 12 7 6 5 0 8Z" })), /* @__PURE__ */ BloomoraUI.h("g", { id: "foamSpark", fill: "#e5ffff" }, /* @__PURE__ */ BloomoraUI.h("path", { d: "M0 -5 1 -1 4 0 1 1 0 5 -1 1 -4 0 -1 -1Z" }))),
    /* @__PURE__ */ BloomoraUI.h(
      "path",
      {
        d: "M56 10H75L-15 249V182Z M125 0H174L18 315H-9Z M194 0H201L112 300H80Z M249 0H280L217 285H140Z M325 10H344L304 311H261Z",
        fill: "url(#sunWater)"
      }
    ),
    /* @__PURE__ */ BloomoraUI.h(
      "g",
      {
        className: "currentGlints",
        fill: "none",
        strokeLinecap: "round",
        stroke: "#b7f9f7"
      },
      Array.from({ length: 56 }, (_, i) => {
        const x = (i * 137.3 + 21) % 408 - 8, y = 14 + i * 53.7 % 211, w = 3 + i * 7 % 18;
        return /* @__PURE__ */ BloomoraUI.h(
          "path",
          {
            key: i,
            d: `M${x} ${y}l${w} -0.5 ${w * 0.39} .8`,
            opacity: 0.08 + i * 13 % 18 / 100,
            strokeWidth: i % 4 === 0 ? 1.6 : 0.9
          }
        );
      })
    ),
    /* @__PURE__ */ BloomoraUI.h("g", { className: "reefSparkles" }, [
      [18, 65],
      [86, 45],
      [300, 76],
      [376, 92],
      [54, 141],
      [343, 162],
      [109, 209],
      [26, 195],
      [275, 226]
    ].map(([x, y], i) => /* @__PURE__ */ BloomoraUI.h("use", { key: i, href: "#foamSpark", x, y }))),
    /* @__PURE__ */ BloomoraUI.h("g", { className: "farShoal" }, [
      [3, 114, 0.7],
      [36, 104, 0.95],
      [17, 130, 0.65],
      [44, 129, 0.42],
      [62, 117, 0.6],
      [115, 218, 0.6],
      [166, 233, 0.76],
      [136, 239, 0.5],
      [150, 218, 0.4],
      [200, 228, 0.48]
    ].map(([x, y, s], i) => /* @__PURE__ */ BloomoraUI.h(
      "use",
      {
        key: i,
        href: "#tinyFish",
        transform: `translate(${x} ${y}) scale(${s})`
      }
    ))),
    /* @__PURE__ */ BloomoraUI.h("g", { transform: "translate(400 0) scale(-1 1)", opacity: ".23" }, /* @__PURE__ */ BloomoraUI.h("g", { className: "farShoal reverse" }, /* @__PURE__ */ BloomoraUI.h("use", { href: "#tinyFish", x: "9", y: "163" }), /* @__PURE__ */ BloomoraUI.h("use", { href: "#tinyFish", x: "36", y: "178" }), /* @__PURE__ */ BloomoraUI.h("use", { href: "#tinyFish", x: "5", y: "184" })))
  ), /* @__PURE__ */ BloomoraUI.h("svg", { className: "reefScene", viewBox: "0 0 400 130", focusable: "false" }, /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      fill: "#186077",
      opacity: ".62",
      d: "M0 112 60 96 85 106 118 109 137 120 185 122 210 126 265 120 289 113 308 113 327 104 354 101 385 70 400 69V130H0Z"
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      fill: "#0c5267",
      d: "M0 104 62 108 91 119 148 122 205 126 260 120 337 118 396 100 400 102V131H0Z"
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    "g",
    {
      className: "reefBubbles",
      fill: "#a2feef",
      stroke: "#d6fff1",
      strokeWidth: ".9",
      fillOpacity: ".1",
      strokeOpacity: ".66"
    },
    [
      [55, 68, 2.9],
      [47, 52, 1.8],
      [58, 45, 3.9],
      [130, 105, 1.9],
      [139, 91, 3.1],
      [330, 72, 3.8],
      [341, 63, 2.2],
      [352, 40, 2.7],
      [273, 98, 2.6]
    ].map(([x, y, r], i) => /* @__PURE__ */ BloomoraUI.h("circle", { key: i, cx: x, cy: y, r }))
  ), /* @__PURE__ */ BloomoraUI.h("g", { className: "reefSwim" }, /* @__PURE__ */ BloomoraUI.h("g", { transform: "translate(67 53) scale(.97)" }, /* @__PURE__ */ BloomoraUI.h(ReefFish, null)), /* @__PURE__ */ BloomoraUI.h("g", { transform: "translate(45 81) scale(.58)" }, /* @__PURE__ */ BloomoraUI.h(ReefFish, null))), /* @__PURE__ */ BloomoraUI.h("g", { transform: "translate(400 0) scale(-1 1)" }, /* @__PURE__ */ BloomoraUI.h("g", { className: "reefSwim reefDuo" }, /* @__PURE__ */ BloomoraUI.h("g", { transform: "translate(80 62) scale(.81)" }, /* @__PURE__ */ BloomoraUI.h(ReefFish, { blue: true })), /* @__PURE__ */ BloomoraUI.h("g", { transform: "translate(49 48) scale(.54)" }, /* @__PURE__ */ BloomoraUI.h(ReefFish, { blue: true })))), /* @__PURE__ */ BloomoraUI.h(ReefRocks, null), /* @__PURE__ */ BloomoraUI.h(ReefRocks, { right: true }), /* @__PURE__ */ BloomoraUI.h("g", { transform: "translate(92 119) rotate(-14)" }, /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      fill: "#f4a54c",
      d: "M0 -10 3 -3 10 -2 5 3 6 9 0 5 -7 8 -5 2 -10 -3 -3 -3Z"
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      fill: "#f9d575",
      d: "M0 -10 0 1 -10 -3 -3 -3Z M0 1 10 -2 5 3Z M0 1 -7 8 0 5Z"
    }
  ))));
}
