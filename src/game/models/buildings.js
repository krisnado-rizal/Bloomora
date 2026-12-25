function createBuildingsModels({
  beam,
  blue,
  box,
  cap,
  color,
  cream,
  cyl,
  dark,
  disc,
  face,
  lamp,
  oak,
  orb,
  pick,
  rand,
  red,
  stone,
  strip,
  tree,
  white,
  wood,
  tau,
  wildSite,
}) {
  const { cos, sin, PI } = Math
  function rigWheel(x, y, z, r) {
    const at = (angle, len) => [
      x + cos(angle) * r * len,
      y + sin(angle) * r * len,
      z,
    ]
    for (let j = 0; j < 8; j++) {
      const a = (j * tau) / 8
      beam([x, y, z], at(a, 1.2), r * 0.096, wood, 5)
      beam(at(a, 0.9), at(a + tau / 8, 0.9), r * 0.114, 0xffb545, 6)
      orb(...at(a, 1.19), r * 0.12, r * 0.12, r * 0.12, oak, 5)
    }
    orb(x, y, z, r * 0.32, r * 0.32, r * 0.21, 0xffca60, 8)
  }
  function boards(x, z, y = 0) {
    for (let j = 0; j < 4; j++) {
      box(
        x + (j % 2) * 0.08,
        y + 0.14 + j * 0.25,
        z,
        2.44,
        0.21,
        0.78,
        j % 2 ? wood : oak,
      )
      for (let m of [-1, 1])
        box(x + 0.83 * m, y + 0.15 + j * 0.25, z, 0.11, 0.256, 0.82, 0xdfac5f)
    }
  }
  function cloth(x, y, z, w, h) {
    for (let j = 0; j < 6; j++)
      box(
        x,
        y + ((j + 0.5) * h) / 6,
        z + sin(j * 0.6) * 0.12,
        w,
        h / 6,
        0.055,
        j === 1 || j === 4 ? red : cream,
      )
  }
  function plot(i) {
    const { x, z } = lots[i],
      lvl = p.built[i],
      bad = damage(i)
    if (missionIsland() && !bad) {
      const finished = atStation(i).find((a) => a.s === 2)
      if (finished) {
        disc(x, 0.04, z, 2.12, 1.53, 0x88cb4d, 14)
        disc(x, 0.055, z, 1.65, 1.16, 0xffdc97, 12)
        if (finished.part === 0) {
          boards(x, z, 0.08)
          boards(x, z - 0.56, 0.62)
        }
        if (finished.part === 1) {
          box(x, 0.22, z, 1.13, 0.35, 0.63, wood)
          cyl(x, 0.34, z, 0.114, 0.092, 1.57, wood)
          rigWheel(x, 1.36, z + 0.18, 1.04)
        }
        if (finished.part === 2) {
          for (const dx of [-1.05, 1.05])
            cyl(x + dx, 0.05, z, 0.075, 0.047, 2.53, wood)
          cloth(x, 0.56, z + 0.02, 2.07, 1.82)
        }
        return
      }
    }
    if (!lvl) return wildSite(i, x, z, bad)
    let tile = bad ? 0xc39862 : 0xd7b66b
    disc(x, 0.045, z, 2.25, 1.68, tile, 12)
    disc(x, 0.047, z, 2.1, 1.53, bad ? 0xbb8b61 : 0xfce09b, 12)
    if (bad >= 2) {
      for (let j = 0; j < 14; j++)
        orb(
          x + rand() * 2.2 - 1,
          0.22,
          z + rand() * 1.4 - 0.7,
          0.55,
          0.55 * rand() + 0.24,
          0.48,
          pick([stone, wood, dark, 0xb79d81]),
          5,
        )
      beam([x - 1, 0.1, z - 0.7], [x + 0.5, 1.4, z + 0.5], 0.14, wood, 4)
      beam([x - 0.4, 0.1, z + 1], [x + 0.9, 1.2, z - 0.2], 0.17, dark, 4)
      for (let a of [-1, 1]) box(x + a * 1.25, 0.39, z, 0.23, 0.72, 0.23, wood)
      return
    }
    if (i >= 5) landmark(i, x, z, bad)
    else if (i === 1) {
      cyl(x, 0.05, z, 1.32, 1.14, 0.54, stone, 10)
      cyl(x, 0.56, z, 1.17, 0.8, 2.6, white, 10)
      for (let y of [0.66, 1.87, 3.1])
        cyl(x, y, z, 1.3 - 0.112 * y, 1.3 - 0.112 * y, 0.13, wood, 10)
      cyl(x, 3.23, z, 1.23, 0.08, 1.25, bad ? dark : 0x3d84b1, 10)
      orb(x, 4.5, z, 0.14, 0.17, 0.14, oak)
      box(x, 0.76, z + 1.17, 0.55, 1.15, 0.19, dark)
      box(x, 0.72, z + 1.24, 0.4, 1, 0.1, wood)
      for (let j = 0; j < 6; j++) {
        let u = x - 2.1 + (j % 3) * 0.47,
          v = z + (j > 2 ? 0.64 : 0.17)
        cyl(u, 0, v, 0.28, 0.26, 0.55, 0xffba3e)
        cyl(u, 0.23, v, 0.285, 0.285, 0.08, wood)
      }
    } else if (i === 3) {
      for (let a of [-1, 1])
        for (let b of [-1, 1])
          box(x + 1.35 * a, 0.45, z + 0.64 * b, 0.15, 0.9, 0.16, wood)
      box(x, 0.88, z, 3.5, 0.19, 1.75, oak)
      for (let a of [-1, 1])
        cyl(x + 1.4 * a, 0.05, z - 0.8, 0.095, 0.07, 2.83, wood)
      beam([x - 1.65, 2.74, z - 0.8], [x + 1.65, 2.74, z - 0.8], 0.08, dark)
      cloth(x, 1.23, z - 0.73, 2.51, 1.43)
      for (let j = 0; j < 3; j++)
        beam(
          [x - 1.43, 1.12, z - 0.2 + j * 0.38],
          [x - 0.3, 1.12, z - 0.2 + j * 0.38],
          0.16,
          j === 0 ? red : cream,
          8,
        )
      for (let a of [0.63, 1.1])
        cyl(x + a, 1.02, z + 0.27, 0.17, 0.17, 0.36, 0x187f80)
    } else {
      let h = i === 0 ? 2.46 : 1.95,
        w = i === 0 ? 3.76 : 3.1,
        c = bad ? 0x956140 : [0xe84e2e, blue, 0x1e9592, red, 0xae68bc][i]
      box(x, 0.27, z, w + 0.2, 0.48, 2.55, stone)
      box(x, h / 2 + 0.19, z, w, h, 2.4, cream)
      for (let a of [-1, 1]) {
        for (let b of [-1, 1])
          box(
            x + a * (w / 2 - 0.08),
            h / 2 + 0.19,
            z + b * 1.19,
            0.17,
            h,
            0.17,
            wood,
          )
        box(x + a * 0.99, 1.28, z + 1.22, 0.7, 0.87, 0.12, dark)
        box(x + a * 0.99, 1.28, z + 1.29, 0.54, 0.7, 0.07, 0x60adbd)
        box(x + a * 0.99, 1.28, z + 1.34, 0.06, 0.77, 0.05, cream)
        box(x + a * 0.99, 1.28, z + 1.34, 0.59, 0.06, 0.05, cream)
        box(x + a * 0.99, 0.86, z + 1.34, 0.85, 0.18, 0.28, oak)
        for (let j = 0; j < 4; j++)
          orb(
            x + a * 0.99 + j * 0.16 - 0.24,
            1,
            z + 1.43,
            0.1,
            0.11,
            0.1,
            j % 2 ? red : 0xffcf41,
            5,
          )
        box(x + (a * w) / 2, 1.25, z, 0.14, 0.76, 0.9, blue)
        box(x + (a * w) / 2, 1.25, z, 0.16, 0.84, 0.07, white)
      }
      box(x, 1.05, z + 1.23, 0.88, 1.6, 0.2, dark)
      box(x, 0.98, z + 1.35, 0.63, 1.48, 0.09, i ? wood : 0x37868b)
      box(x, 0.16, z + 1.48, 1.25, 0.23, 0.45, 0xbb956d)
      orb(x + 0.2, 0.86, z + 1.45, 0.08, 0.08, 0.08, 0xffdb6c)
      box(x, h + 0.09, z, w + 0.46, 0.21, 2.9, dark)
      for (let j = 0; j < 6; j++) {
        const rect = (y, r, d) =>
          [
            [-r, -d],
            [r, -d],
            [r, d],
            [-r, d],
          ].map(([a, b]) => [x + a, y, z + b])
        let a = rect(
            h + 0.17 + j * 0.2,
            w / 2 + 0.39 - j * 0.123,
            1.61 - j * 0.247,
          ),
          b = rect(
            h + 0.4 + j * 0.2,
            w / 2 + 0.21 - j * 0.123,
            1.33 - j * 0.247,
          )
        strip(a, b, color(c, j % 2 ? 0.99 : 1.04), [x, h, z])
        cap(b, c, [x, h, z])
        strip(
          a,
          rect(h + 0.1 + j * 0.2, w / 2 + 0.39 - j * 0.123, 1.61 - j * 0.247),
          color(c, 0.82),
          [x, h, z],
        )
      }
      box(x, h + 1.42, z, w - 0.61, 0.15, 0.29, color(c, 0.89))
      if (i === 0) {
        box(x, h + 0.53, z + 1.25, 1.22, 1.25, 0.68, white)
        cyl(x, h + 1.14, z + 1.25, 0.91, 0.05, 0.78, 0xbc3423, 5)
        beam([x, h + 0.55, z + 1.42], [x, h + 0.55, z + 1.62], 0.43, dark, 14)
        beam(
          [x, h + 0.55, z + 1.61],
          [x, h + 0.55, z + 1.66],
          0.36,
          0xffe79e,
          14,
        )
        box(x, h + 0.67, z + 1.69, 0.052, 0.28, 0.042, dark)
        box(x + 0.1, h + 0.55, z + 1.69, 0.22, 0.05, 0.05, dark)
      }
      if (i === 4 || i === 2) {
        for (let j = -3; j <= 3; j++)
          box(
            x + j * 0.39,
            h - 0.13,
            z + 1.57,
            0.39,
            0.16,
            0.89,
            j % 2 ? white : c,
          )
      }
      if (i !== 4) {
        box(x + 1.05, h + 1.15, z - 0.3, 0.48, 1.34, 0.47, 0x985144)
        box(x + 1.05, h + 1.84, z - 0.3, 0.62, 0.23, 0.59, 0xb16142)
      }
    }
    if (i === 1) boards(x - 1.23, z + 1.3)
    if (i === 2) rigWheel(x, 2.54, z + 1.16, 0.6)
    if (lvl >= 2) {
      for (let a of [-1, 1]) {
        lamp(x + a * 2, z + 0.84)
        box(x + a * 1.9, 0.33, z + 0.23, 0.51, 0.56, 0.53, wood)
        orb(x + a * 1.9, 0.75, z + 0.23, 0.41, 0.51, 0.43, 0x58b038)
      }
    }
    if (bad)
      for (let j = 0; j < 7; j++)
        box(
          x - 1.6 + rand() * 3.2,
          0.15,
          z + 1.32,
          0.29,
          0.2,
          0.24,
          0x86503a,
          rand(),
        )
  }

  // Individual silhouettes keep the outer districts readable when zoomed out.
  function landmark(i, x, z, bad) {
    const sun = 0xffcd4e,
      glaze = bad ? 0x96704b : 0x72c7cf,
      cherry = 0xed788a
    const paint = (c) => (bad ? 0x996747 : c)
    const block = (a, h, b, w, k, d, c, rot = 0) =>
      box(x + a, h, z + b, w, k, d, c, rot)
    const stack = (y, b, t, h, c, n = 10) => cyl(x, y, z, b, t, h, c, n)
    const door = (d) => {
      block(0, 0.7, d, 0.75, 1.24, 0.15, dark)
      block(0, 0.68, d + 0.1, 0.54, 1.16, 0.08, wood)
      orb(x + 0.16, 0.67, z + d + 0.16, 0.055, 0.055, 0.055, sun)
    }
    if (i === 5) {
      stack(0.09, 1.14, 1.05, 0.36, stone)
      for (let j = 0; j < 5; j++)
        stack(
          0.42 + j * 0.57,
          1 - j * 0.09,
          0.91 - j * 0.09,
          0.57,
          j % 2 ? paint(red) : white,
        )
      stack(3.22, 1, 1, 0.19, dark)
      stack(3.39, 0.58, 0.58, 0.7, sun)
      for (let j = 0; j < 8; j++)
        cyl(
          x + 0.62 * sin((j * PI) / 4),
          3.39,
          z + 0.62 * cos((j * PI) / 4),
          0.052,
          0.052,
          0.7,
          dark,
          5,
        )
      stack(4.08, 0.92, 0.08, 0.66, paint(red))
      stack(4.65, 0.09, 0.07, 0.4, oak)
      door(0.91)
      block(0.12, 2.34, 0.75, 0.34, 0.45, 0.1, blue)
      for (let k of [-1, 1])
        orb(x + k * 1.42, 0.3, z - 0.3, 0.53, 0.6, 0.64, stone)
    } else if (i === 8) {
      stack(0.08, 1.56, 1.42, 0.44, stone)
      stack(0.49, 1.42, 1.42, 1.35, cream)
      stack(1.8, 1.58, 1.58, 0.22, dark)
      orb(x, 1.98, z, 1.45, 1.46, 1.45, paint(0x5c66ad), 12)
      stack(2.29, 1.47, 1.45, 0.12, oak)
      beam(
        [x + 0.3, 2.7, z + 0.6],
        [x + 1.55, 3.8, z + 1.55],
        0.33,
        blue,
        10,
        0.46,
      )
      beam([x + 1.51, 3.78, z + 1.51], [x + 1.72, 3.96, z + 1.68], 0.5, sun, 10)
      beam(
        [x + 1.71, 3.96, z + 1.67],
        [x + 1.79, 4.04, z + 1.74],
        0.35,
        0x234868,
        10,
      )
      door(1.43)
    } else if (i === 10) {
      for (const b of [-0.58, 0.56]) {
        for (const a of [-1.6, 1.6])
          cyl(x + a, 0.04, z + b, 0.14, 0.09, 2.85, wood)
        beam([x - 1.81, 2.8, z + b], [x + 1.81, 2.8, z + b], 0.1, oak, 6)
        cloth(x, 0.4, z + b, 2.98, 2.36)
      }
    } else if (i === 12) {
      for (let s of [-1, 1])
        for (let u of [-1, 1]) {
          block(s * 0.74, 1.29, u * 0.74, 0.22, 2.55, 0.22, wood)
          beam(
            [x + s * 0.74, 0.17, z + u * 0.74],
            [x - s * 0.74, 2.25, z + u * 0.74],
            0.078,
            dark,
          )
        }
      stack(2.32, 1.31, 1.31, 1.57, paint(0x5ab2bd))
      for (let y of [2.32, 2.68, 3.56, 3.85]) stack(y, 1.37, 1.37, 0.12, cream)
      stack(4, 1.55, 0.09, 0.7, paint(blue))
      for (let j = 0; j < 10; j++)
        block(-0.5, j * 0.26 + 0.22, 0.86, 0.59, 0.08, 0.12, oak)
    } else if (i === 13) {
      for (let j = -4; j <= 4; j++)
        block(j * 0.49, 0.17, 0, 0.46, 0.21, 2.85, oak)
      for (let s of [-1, 1]) block(s * 1.82, 1.35, -0.92, 0.2, 2.75, 0.21, dark)
      block(0, 2.7, -0.92, 4.1, 0.19, 0.23, dark)
      block(1.04, 2.19, -0.92, 0.051, 1.02, 0.08, wood)
      cyl(x + 1.04, 1.59, z - 0.92, 0.21, 0.12, 0.3, sun)
      cyl(x, 0.4, z + 0.25, 1.23, 1.87, 0.77, paint(0xc77334), 10, 0.46)
      cyl(x, 1.15, z + 0.25, 1.9, 1.88, 0.13, cream, 10, 0.46)
      cyl(x, 1.27, z + 0.25, 1.63, 1.6, 0.04, 0x894635, 10, 0.46)
      block(-0.35, 1.96, 0, 0.1, 1.61, 0.1, wood)
      face([x - 0.3, 2.65, z], [x - 0.3, 1.48, z], [x + 0.7, 1.48, z], white)
    } else if (i === 14) {
      stack(0.13, 1.95, 1.76, 0.4, stone, 8)
      for (let j = 0; j < 8; j++)
        cyl(
          x + 1.41 * sin((j * PI) / 4),
          0.49,
          z + 1.41 * cos((j * PI) / 4),
          0.105,
          0.108,
          1.73,
          paint(red),
          6,
        )
      for (let j = 0; j < 3; j++) {
        stack(2 + j * 0.76, 2.02 - j * 0.45, 1.96 - j * 0.45, 0.18, 0x366871, 8)
        stack(
          2.17 + j * 0.76,
          2 - j * 0.45,
          0.87 - j * 0.41,
          0.69,
          paint(0x238e86),
          8,
        )
      }
      stack(4.2, 0.14, 0.035, 0.52, sun)
      orb(x, 1.55, z, 0.46, 0.54, 0.46, 0xffa033)
    } else {
      const c = paint(
        { 6: 0x4878b6, 7: 0xea6642, 9: 0x53a8a6, 11: 0x9869cf }[i],
      )
      block(0, 0.32, 0, 3.5, 0.48, 2.58, stone)
      block(0, 1.18, 0, 3.26, 1.77, 2.25, cream)
      for (let s of [-1, 1]) {
        block(0.98 * s, 1.23, 1.14, 0.87, 0.93, 0.1, dark)
        block(0.98 * s, 1.24, 1.2, 0.73, 0.78, 0.08, glaze)
        block(0.98 * s, 1.23, 1.25, 0.08, 0.81, 0.05, cream)
        block(0.98 * s, 1.23, 1.25, 0.77, 0.08, 0.05, cream)
        block(1.55 * s, 1.19, 1.1, 0.15, 2, 0.15, wood)
      }
      door(1.23)
      for (let s of [-1, 1])
        for (let j = 0; j < 6; j++)
          block(
            0,
            2.08 + j * 0.17,
            s * (1.34 - j * 0.235),
            3.84 - j * 0.04,
            0.24,
            0.37,
            j % 2 ? c : color(c, 0.94),
          )
      block(0, 3.19, 0, 3.89, 0.15, 0.25, oak)
      if (i === 6) {
        boards(x - 0.57, z + 1.59)
        boards(x + 0.42, z + 1.53, 1.04)
      } else if (i === 9) {
        block(0, 2.4, 1.51, 0.1, 1.12, 0.16, dark)
        block(0, 2.69, 1.51, 0.73, 0.1, 0.16, dark)
        for (let m of [-1, 1])
          beam([x, 1.86, z + 1.51], [x + 0.6 * m, 2.23, z + 1.51], 0.089, dark)
        orb(x, 2.94, z + 1.5, 0.145, 0.145, 0.1, sun, 8)
      } else if (i === 7) {
        for (let m of [-1, 1])
          for (let j = 0; j < 6; j++)
            cyl(
              x + m * 1.05,
              0.11 + j * 0.157,
              z + 1.56,
              0.4,
              0.4,
              0.13,
              sun,
              10,
            )
        for (let j = -4; j <= 4; j++)
          block(j * 0.4, 1.9, 1.48, 0.4, 0.11, 0.77, j % 2 ? cherry : white)
      } else {
        cyl(x, 3.19, z, 0.12, 0.04, 1.46, dark)
        for (let j = 0; j < 4; j++)
          block(0, 3.57 + j * 0.24, 0, 1.95 - j * 0.41, 0.067, 0.08, stone)
        orb(x, 4.73, z, 0.12, 0.13, 0.115, red, 7)
      }
    }
  }
  function decor(a) {
    let { x, z, j } = a
    if (j === 0) tree(x, z, 2.45, 2)
    if (j === 1) {
      cyl(x, 0.05, z, 0.79, 0.81, 0.41, stone, 12)
      cyl(x, 0.44, z, 0.73, 0.74, 0.05, 0x52d4e5, 12)
      cyl(x, 0.46, z, 0.27, 0.11, 0.61, white)
      cyl(x, 1, z, 0.14, 0.49, 0.29, stone)
      orb(x, 1.4, z, 0.17, 0.28, 0.17, 0x8af6ff)
    }
    if (j === 2)
      for (let i = -1; i <= 1; i++) {
        let y = i ? 0.4 : 0.63
        cyl(x + i * 0.31, 0.06, z, 0.09, 0.11, y, cream)
        orb(x + i * 0.31, y, z, y * 0.5, y * 0.36, y * 0.5, red)
      }
    if (j === 3) {
      for (let a of [-1, 1]) {
        box(x + a * 0.72, 0.83, z, 0.105, 1.66, 0.1, wood)
        beam([x + a * 0.4, 0.48, z], [x + a * 0.4, 1.62, z], 0.027, dark)
      }
      box(x, 1.65, z, 1.64, 0.12, 0.12, wood)
      box(x, 0.46, z, 0.94, 0.1, 0.42, oak)
    }
    if (j === 4) {
      box(x, 0.37, z, 1.34, 0.67, 0.69, wood)
      for (let a of [-1, 1]) box(x + a * 0.6, 0.86, z, 0.075, 1.67, 0.08, wood)
      for (let i = -2; i <= 2; i++)
        box(x + i * 0.3, 1.65, z, 0.3, 0.21, 0.99, i % 2 ? cream : red)
      for (let a = -2; a <= 2; a++)
        orb(
          x + a * 0.21,
          0.84,
          z,
          0.14,
          0.12,
          0.14,
          a % 2 ? 0xf9bc2f : 0x9cd844,
          5,
        )
    }
    if (j === 5) {
      cyl(x, 0.05, z, 0.28, 0.21, 0.4, wood)
      for (let a of [-1, 1])
        beam([x + a * 0.16, 0.4, z], [x + a * 0.34, 1.2, z], 0.025, dark)
      orb(x, 1.68, z, 0.7, 0.89, 0.71, red)
      cyl(x, 1.55, z, 0.71, 0.7, 0.19, cream)
    }
  }
  return { plot, landmark, decor, rigWheel, boards, cloth }
}
