function createShipModels({
  beam,
  boards,
  box,
  cap,
  cloth,
  cream,
  cyl,
  dark,
  disc,
  face,
  oak,
  orb,
  red,
  rigWheel,
  strip,
  tau,
  villager,
  wood,
}) {
  const { abs, cos, max, min, PI, sin, sqrt } = Math
  // The two birds tie the hull to the lantern in the opening story.
  function carving(x, y, z) {
    for (const j of [-1, 1]) {
      const u = x + j * 0.218,
        v = y + 0.024 * j
      for (const sign of [-1, 1]) {
        beam(
          [u, v - 0.05, z],
          [u + sign * 0.085, v + 0.033, z],
          0.022,
          0x653520,
          5,
        )
        beam(
          [u + sign * 0.085, v + 0.033, z],
          [u + sign * 0.166, v + 0.054, z],
          0.024,
          0x653520,
          5,
          0.012,
        )
      }
    }
  }
  function ship(t, s, mesh) {
    const storm = s === 1,
      wreck = s === 2,
      repair = s === 5,
      docked = s === 7
    const installed = (i) =>
      docked
        ? Number(!!(shipMask() & (1 << i)))
        : repair
          ? partProgress(i)
          : wreck
            ? Number(!required(i))
            : 1
    const plank = installed(0),
      helm = installed(1),
      rig =
        storm && required(2) ? max(0, min(1, (3.03 - t) * 2.5)) : installed(2)
    const leaving = max(0, t - 2.8)
    const u = wreck
        ? 0.195
        : repair
          ? 0
          : storm
            ? 0.19 * cos(t * 2.72)
            : 0.034 * cos(t * 1.86),
      c = cos(u),
      a = sin(u),
      heave = wreck
        ? 0.01
        : sin(t * (storm ? 3.56 : 1.86)) *
          (storm ? 0.34 : repair ? 0.025 : 0.079)
    const X = docked
      ? 0
      : wreck
        ? -2.08
        : repair
          ? 0
          : s === 3
            ? min(4.4, 0.32 * leaving ** 2)
            : s === 4
              ? 0.25 - 3.5 * Math.exp(-0.57 * t)
              : -1.4 + 1.67 * (1 - Math.exp(-0.38 * t))
    const Z = docked ? 0 : wreck ? 0.36 : 0.46
    if (!docked && !wreck && !repair && (s !== 4 || t < 3.3)) {
      for (let j = 0; j < 34; j++) {
        const k = (j / 34 + t * 0.83) % 1,
          side = j % 2 ? 1 : -1
        disc(
          X + 2.6 - k * 7,
          0.06 + sin(t * 3 + j) * 0.032,
          Z + side * (0.68 + 1.2 * k + 0.16 * sin(t * 3 + j)),
          0.14 + 0.23 * k,
          0.078,
          storm ? 0xcde0e5 : s === 4 ? 0xffdeb2 : 0xeafffa,
          6,
        )
      }
    }
    const start = mesh.length
    const hull = (y, w, d, bulge) =>
      Array.from({ length: 14 }, (_, k) => {
        let theta = (k * tau) / 14
        return [
          cos(theta) * w,
          y + bulge * cos(theta) ** 4,
          sin(theta) * d * (1 - 0.25 * cos(theta)),
        ]
      })
    const body = [
      [-0.42, 2.57, 0.68, 0.18, wood],
      [0.29, 3.28, 1.05, 0.27, 0x964425],
      [0.41, 3.42, 1.08, 0.28, 0x41a8a9],
      [0.7, 3.53, 1.13, 0.36, 0xb66536],
      [0.84, 3.65, 1.16, 0.45, cream],
      [0.98, 3.65, 1.16, 0.44, 0x713c26],
    ]
    let prev
    for (let [y, w, d, b, col] of body) {
      let row = hull(y, w, d, b)
      if (prev) strip(prev, row, col, [0, 1, 0])
      prev = row
    }
    cap(prev, oak, [0, 0.61, 0])
    for (let j = -7; j < 8; j++) {
      const x = 0.328 * j,
        d = (1 - (0.25 * x) / 3.65) * sqrt(1 - (x / 3.6) ** 2)
      box(
        x,
        1.021 + 0.23 * (x / 3.25) ** 4,
        0,
        0.321,
        0.036,
        d * 2.15,
        j % 2 ? 0xf4b26b : 0xeb9f5c,
      )
    }
    box(1.62, 1.22, -0.07, 0.67, 0.45, 0.62, wood)
    for (let k of [1.41, 1.83]) box(k, 1.22, -0.07, 0.068, 0.47, 0.65, cream)
    if (docked && !plank) {
      box(1.24, 1.082, 0.49, 0.96, 0.05, 0.63, 0x4c3028)
      for (let j of [-1, 1])
        box(1.24 + j * 0.42, 1.12, 0.54, 0.18, 0.068, 0.81, 0x9d5436, 0.4 * j)
    }
    for (let i = -2; i <= 2; i++) {
      const z = 1.11 - 0.07 * i * i - i * 0.051
      beam([i, 0.58, z - 0.12], [i, 0.58, z + 0.04], 0.156, 0xffc052, 9)
      beam([i, 0.58, z + 0.03], [i, 0.58, z + 0.08], 0.104, 0x234e61, 9)
    }
    for (let sign of [-1, 1]) {
      beam([-3.05, 1.19, sign * 0.83], [-2.72, 1.7, sign * 0.83], 0.056, dark)
      box(-2.56, 1.34, sign * 0.56, 0.66, 0.63, 0.58, wood)
    }
    box(-2.6, 1.71, 0, 0.87, 0.12, 1.82, 0x356d6a)
    beam([-2.54, 1.75, 0.55], [-2.54, 2.49, 0.55], 0.038, dark)
    orb(-2.54, 2.51, 0.55, 0.15, 0.2, 0.14, 0xffd265)
    if (s < 2) {
      box(1.48, 0.7, 1.044, 1.56, 0.385, 0.14, 0xe9a452)
      carving(1.48, 0.7, 1.13)
    }
    if (wreck || repair || s >= 3) {
      box(1.5, 0.56, 0.985, 1.42, 0.85, 0.26, 0x452b2a)
      for (let j = 0; j < 2; j++) {
        const r = max(0, min(1, plank * 1.55 - 0.55 * j))
        if (!r) continue
        const y = 0.365 + j * 0.42 + (1 - r) * 1.96,
          x = 1.48 + (1 - r) * 1.41
        box(x, y, 1.134, 1.56, 0.385, 0.14, j ? 0xe9a452 : 0xbe753c)
        if (j) carving(x, y, 1.225)
        for (let d of [-1, 1])
          orb(x + 0.61 * d, y, 1.223, 0.055, 0.055, 0.04, 0x613d32, 6)
      }
    }
    if (helm > 0) {
      const xx = -2.55 - (1 - helm) * 1.21,
        yy = 1.88 + 1.75 * (1 - helm)
      beam([xx, yy, 0.34], [xx, yy, 1.06], 0.11, wood)
      for (let d = 0; d < 8; d++) {
        const ang = (tau * d) / 8 + (1 - helm) * 2.3
        const at = (angle, r) => [
          xx + r * cos(angle),
          yy + r * sin(angle),
          1.09,
        ]
        beam(at(ang, 0), at(ang, 0.57), 0.05, wood, 5)
        beam(at(ang, 0.415), at(ang + tau / 8, 0.415), 0.065, 0xffb444, 6)
        orb(...at(ang, 0.57), 0.072, 0.072, 0.072, sunGold, 5)
      }
      orb(xx, yy, 1.11, 0.16, 0.16, 0.1, sunGold, 8)
    }
    const rigStart = mesh.length
    const mastHeight = rig === 0 ? 2.71 : 5.33
    cyl(-0.42, 0.98, -0.3, 0.103, 0.063, mastHeight - 1, wood, 8)
    const wind = sin(t * (storm ? 6.38 : 2.9))
    if (rig > 0) {
      // Billowing panels tied to the mast and a wooden boom.
      for (let j = 0; j < 9; j++) {
        const row = (k) => {
          let v = k / 9,
            w = 2.59 - 0.79 * v
          return Array.from({ length: 8 }, (_, a) => {
            let f = a / 7
            return [
              -0.4 + f * w - 0.27 * v,
              2.15 + v * 2.67 + f * 0.19,
              -0.29 +
                sin(f * PI) * (0.39 + 0.12 * wind) * sin(0.13 + v * 2.8) +
                f * 0.08 * wind,
            ]
          })
        }
        strip(
          row(j),
          row(j + 1),
          [1, 7].includes(j) ? 0xe85833 : 0xfff3cf,
          [-0.1, 2, -1.4],
        )
      }
      face(
        [-0.55, 4.77, -0.26],
        [-0.7, 2.47, -0.26],
        [-2.16, 2.59, -0.11],
        0xffb742,
      )
      beam([-0.71, 2.14, -0.26], [2.39, 2.36, -0.21], 0.062, wood)
      beam([-0.69, 4.82, -0.28], [1.58, 5.01, -0.26], 0.052, wood)
      beam([-0.46, 5.19, -0.33], [-3.4, 1.18, -0.38], 0.02, dark)
      beam([1.49, 4.97, -0.22], [3.45, 1.33, -0.23], 0.019, dark)
      face(
        [-0.44, 5.13, -0.3],
        [-0.44, 5.73, -0.3],
        [-1.68, 5.55 + 0.14 * wind, -0.3],
        red,
      )
      cyl(-0.42, 5.17, -0.3, 0.045, 0.041, 0.56, wood)
      orb(-0.42, 5.74, -0.3, 0.085, 0.105, 0.085, sunGold)
      orb(0.62, 3.59, 0.21, 0.52, 0.54, 0.066, 0xe99c30, 9)
      orb(0.62, 3.59, 0.266, 0.39, 0.42, 0.053, 0xffcb53, 9)
      for (let sign of [-1, 1])
        beam(
          [0.62, 3.33, 0.35],
          [0.62 + sign * 0.22, 3.81, 0.35],
          0.096,
          0x20806c,
          6,
          0.038,
        )
    } else {
      beam([-0.4, 2.64, -0.29], [2.6, 1.2, -0.29], 0.079, wood)
      face([-0.41, 2.49, -0.26], [-0.42, 1.1, -0.21], [2.31, 1.2, -0.32], cream)
      beam([-0.4, 2.44, -0.3], [-2.5, 1.27, -0.23], 0.036, dark)
    }
    if (rig > 0 && rig < 1) {
      for (let k = rigStart; k < mesh.length; k++)
        for (let i = 0; i < 3; i++) {
          const [x, y, z] = mesh[k][i]
          mesh[k][i] = [
            x + (1 - rig) * (y - 1) * 0.39,
            1 + (y - 1) * (0.34 + rig * 0.66),
            z,
          ]
        }
    }
    if (!docked && !wreck && !repair) {
      const count = min(p.members.length, 5)
      for (let j = 0; j < count; j++) {
        const b = s === 3 ? min(1, max(0, (t - 0.23 * j) / 1.64)) : 1,
          pos = ((count - 1) / 2 - j) * 0.9,
          ax = (-1.8 - 0.32 * j) * (1 - b) + pos * b
        const rise = 0.37 + 0.74 * b + 0.47 * sin(b * PI) + 0.023 * abs(pos)
        villager(
          ax,
          -1.8 + 2.34 * b,
          p.members[j].av,
          b < 1 ? 0.72 : 0.3 * sin(t + j),
          b > 0 && b < 1,
          t,
          0.684,
          rise,
        )
      }
    }
    for (let k = start; k < mesh.length; k++) {
      let q = mesh[k]
      for (let i = 0; i < 3; i++) {
        let [x, y, z] = q[i]
        q[i] = [X + x * c - y * a, y * c + x * a + heave, Z + z]
      }
    }
    if (wreck && journey.found) {
      const a = journey.found
      const bob = 0.04 * sin(t * 2.3)
      villager(1.99, -0.79, p.members[a.m].av, -0.26, false, t, 0.84, 0.31)
      villager(4.4, -0.79, p.members[p.lead].av, -0.4, false, t, 0.81, 0.31)
      if (a.part === 0) {
        boards(3.21, 0.16, 0.27)
        carving(3.21, 1.16, 0.569)
      }
      if (a.part === 1) rigWheel(3.19, 1.24 + bob, 0.09, 0.83)
      if (a.part === 2) {
        for (const x of [2.38, 4.01])
          cyl(x, 0.17, 0.08, 0.059, 0.043, 2.29, wood)
        cloth(3.19, 0.62 + bob, 0.19, 1.68, 1.67)
      }
    } else if (wreck)
      for (let j = 0; j < min(5, p.members.length); j++)
        villager(
          1.12 + j * 0.92,
          -0.94,
          p.members[j].av,
          -0.4,
          false,
          t,
          0.74,
          0.28,
        )
  }
  const sunGold = 0xffc54c
  return { ship }
}
