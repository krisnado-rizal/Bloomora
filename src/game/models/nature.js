function createNatureModels({
  beam,
  box,
  cream,
  cyl,
  dark,
  disc,
  oak,
  orb,
  pick,
  rand,
  stone,
  tau,
  tree,
  white,
  wood,
}) {
  const { cos, sin } = Math
  // A new building replaces only the natural features of its own site.
  function wildSite(i, x, z, bad) {
    const worn = bad === 1,
      dead = bad === 2
    disc(
      x,
      0.037,
      z,
      2.1,
      1.42,
      dead ? 0xbf834b : worn ? 0xe4b455 : 0x8ccd47,
      16,
    )
    function rock(a, b, r, h = r) {
      disc(x + a, 0.065, z + b, r * 1.26, r, dead ? 0x86543e : 0x68994c, 8)
      orb(
        x + a,
        0.25 * h,
        z + b,
        r,
        h,
        r * 0.82,
        dead ? 0x946f58 : pick([0xa2b3ba, 0x8198aa, 0xb5bdad]),
        6,
      )
    }
    function wildTree(a, b, h, k) {
      if (!dead) tree(x + a, z + b, h, worn ? 3 : k)
      else {
        beam(
          [x + a, 0, z + b],
          [x + a + 0.15, h * 0.74, z + b],
          0.18,
          wood,
          6,
          0.07,
        )
        for (let s of [-1, 1])
          beam(
            [x + a + 0.06, h * 0.32, z + b],
            [x + a + s * 0.49, h * 0.58, z + b + 0.18],
            0.075,
            dark,
            5,
            0.025,
          )
      }
    }
    if (i >= 5) {
      const grove = [6, 7, 9, 10, 11, 14].includes(i)
      if (grove) {
        wildTree(-0.72, -0.32, 2.78, i === 14 || i === 9 ? 2 : i % 2)
        wildTree(0.81, -0.34, 2.16, i === 14 ? 2 : 0)
      } else {
        rock(-0.31, -0.31, 1.15, 1.87)
        rock(0.87, -0.03, 0.78, 0.85)
      }
      rock(-1.3, 0.34, 0.42, 0.46)
      if (!dead)
        for (let j = 0; j < 13; j++) {
          let a = x - 1 + rand() * 2.5,
            b = z + 0.54 + rand() * 0.51
          cyl(a, 0.09, b, 0.03, 0.046, 0.24, 0x287345, 4)
          orb(
            a,
            0.33,
            b,
            0.11,
            0.108,
            0.11,
            worn ? oak : [0xffafc5, cream, 0xffcc4c][(i + j) % 3],
            5,
          )
        }
      if ([7, 12, 13].includes(i))
        disc(x, 0.108, z + 0.87, 1.43, 0.56, dead ? wood : 0x36cdd4)
      return
    }
    if (i === 0) {
      wildTree(-1.47, -0.6, 2.75, 1)
      wildTree(1.35, -0.75, 2.33, 0)
      disc(x, 0.049, z, 1.32, 1, 0xecd285)
      for (let j = 0; j < 11; j++)
        orb(
          x + 0.68 * cos((j * tau) / 11),
          0.16,
          z + 0.64 * sin((j * tau) / 11),
          0.21,
          0.19,
          0.2,
          stone,
          5,
        )
      for (let d of [-1, 1]) {
        beam(
          [x - 0.43, 0.21, z + d * 0.39],
          [x + 0.43, 0.21, z - d * 0.39],
          0.14,
          wood,
          7,
        )
        beam(
          [x + d * 1.21, 0.22, z - 0.31],
          [x + d * 1.21, 0.22, z + 0.74],
          0.22,
          wood,
          9,
        )
      }
    } else if (i === 1) {
      wildTree(-0.08, -0.55, 3.56, 1)
      wildTree(1.27, -0.14, 2.26, 1)
      wildTree(-1.42, 0.12, 2.18, 0)
      for (let a of [-0.68, -0.16, 0.52]) rock(a, 0.65, 0.25 + rand() * 0.16)
    } else if (i === 2) {
      wildTree(1.3, -0.61, 2.82, 1)
      rock(-0.47, -0.21, 1.03, 1.34)
      rock(0.6, 0.28, 0.68, 0.83)
      rock(-1.38, 0.29, 0.61)
      for (let j = 0; j < 7; j++) {
        let X = x - 1.22 + j * 0.32,
          Z = z + 0.8 - rand() * 0.37,
          h = 0.34 + rand() * 0.69
        cyl(
          X,
          0.09,
          Z,
          0.17,
          0.14,
          h,
          dead ? 0xa56d50 : worn ? 0xd1923a : 0x3acccb,
          5,
        )
        cyl(
          X,
          0.09 + h,
          Z,
          0.14,
          0.01,
          0.24,
          dead ? 0xc98c5c : worn ? 0xfcb541 : 0x89fff2,
          5,
        )
      }
    } else if (i === 3) {
      wildTree(-1.57, -0.58, 2.35, 2)
      for (let j = 0; j < 23; j++) {
        let a = x + rand() * 2.85 - 1.14,
          b = z + rand() * 1.63 - 0.83,
          h = rand() * 0.57 + 0.32
        cyl(a, 0.05, b, 0.038, 0.025, h, dead ? dark : 0x448a3b, 5)
        if (!dead) {
          orb(
            a,
            h,
            b,
            0.18,
            0.16,
            0.15,
            worn ? 0xaa6d39 : pick([0xffac25, 0xff6e75, 0xfff4cd, 0xffca18]),
            6,
          )
          orb(a, h + 0.07, b + 0.08, 0.095, 0.109, 0.1, 0xffcf52, 5)
        }
      }
      rock(1.57, 0.68, 0.35)
    } else {
      wildTree(1.44, -0.72, 2.5, 2)
      disc(x - 0.3, 0.06, z, 1.95, 1.32, dead ? 0xa37848 : 0xf1d479, 15)
      if (!dead) {
        disc(x - 0.3, 0.068, z, 1.78, 1.15, worn ? 0x7ead72 : 0x74efe0, 16)
        disc(x - 0.3, 0.074, z, 1.5, 0.93, worn ? 0x5d8051 : 0x3fc9d4, 16)
        for (let [a, b] of [
          [-1.26, 0.38],
          [-0.84, 0.76],
          [0.72, -0.15],
          [0.89, 0.31],
        ]) {
          disc(x + a, 0.09, z + b, 0.25, 0.21, 0x7cd34f, 9)
          orb(x + a, 0.15, z + b, 0.102, 0.135, 0.11, 0xff89b0, 5)
        }
      }
      for (let j = 0; j < 6; j++)
        rock(-1.78 + j * 0.43, -0.78 - rand() * 0.24, 0.28 + rand() * 0.2)
    }
    if (!dead)
      for (let j = 0; j < 9; j++)
        cyl(
          x - 1.6 + rand() * 3.2,
          0.057,
          z + 1.02 + rand() * 0.19,
          0.08,
          0.014,
          0.22 + rand() * 0.17,
          worn ? 0xb07d38 : 0x479541,
          4,
        )
  }
  function wildMotion(t) {
    if (!p.built[0] || damage(0) === 2) {
      let { x, z } = lots[0]
      for (let j = 0; j < 6; j++)
        cyl(
          x + 0.21 * cos(j * 2.1),
          0.23,
          z + 0.19 * sin(j * 2.1),
          0.225,
          0.013,
          0.56 + 0.2 * sin(t * 5 + j * 1.6),
          0xff5b14,
          5,
        )
      cyl(x, 0.27, z + 0.18, 0.32, 0.03, 1.04 + 0.12 * sin(t * 5), 0xffc427, 6)
      cyl(x, 0.25, z + 0.33, 0.22, 0.03, 0.62 + 0.16 * sin(t * 6), 0xffef85, 5)
      for (let j = 0; j < 7; j++)
        orb(
          x + sin(t * 3 + j) * 0.23,
          0.55 + ((j * 0.31 + t * 0.55) % 1) * 1.6,
          z,
          0.041,
          0.062,
          0.041,
          0xffe57a,
          4,
        )
    }
    if (!p.built[4] && damage(4) === 0) {
      let { x, z } = lots[4]
      x += 0.45 * sin(t * 0.77) - 0.4
      z += 0.2 * cos(t * 0.93)
      let dir = cos(t * 0.77) > 0 ? 1 : -1
      disc(x, 0.082, z, 0.48, 0.31, 0xb7ffff)
      orb(x, 0.21, z, 0.31, 0.19, 0.21, white, 7)
      orb(x + 0.2 * dir, 0.41, z, 0.16, 0.17, 0.16, white, 7)
      box(x + 0.37 * dir, 0.39, z, 0.14, 0.069, 0.14, 0xff8d27)
      orb(x + 0.23 * dir, 0.45, z + 0.148, 0.026, 0.028, 0.025, dark, 4)
    }
  }

  return { wildSite, wildMotion }
}
