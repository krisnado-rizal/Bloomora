function createCharactersModels({ beam, dark, disc, orb, red, white, wood }) {
  const { abs, cos, max, sin } = Math
  // Articulated player models, facing in the direction of travel.
  function villager(x, z, av, heading, run, t, sz, floorY = 0) {
    const h = heading,
      dx = cos(h),
      dz = -sin(h),
      fx = sin(h),
      fz = cos(h)
    let stride = run ? sin(t * 13) * 0.23 : 0,
      u = abs(stride) * 0.45 + 0.016 * sin(t * 3 + av)
    const pt = (a, y, b) => [
      x + sz * (dx * a + fx * b),
      floorY + sz * (y + u),
      z + sz * (dz * a + fz * b),
    ]
    const ball = (a, y, b, w, k, d, c, n = 7) =>
      orb(...pt(a, y, b), w * sz, k * sz, d * sz, c, n)
    let hood = [
        0xfff5db,
        0xf58b2e,
        0xad6632,
        white,
        0x84c648,
        0xffc037,
        0xf9efe2,
        0xbf8dda,
        0xd98b3c,
      ][av],
      coat = [
        0x1b9977,
        0x437da9,
        0xf0ad26,
        0xf46186,
        wood,
        red,
        dark,
        0xa36cb8,
        0x438b71,
      ][av]
    let ear = av === 0 || av === 7 ? 0.35 : 0.15
    if (!floorY) disc(x, 0.06, z, 0.46 * sz, 0.3 * sz, 0x648d48)
    for (let i of [-1, 1]) {
      let a = pt(i * 0.15, 0.51, 0),
        b = pt(i * 0.15, 0.19 + max(0, stride * i) * 0.45, stride * i)
      beam(a, b, 0.116 * sz, 0x425268)
      orb(b[0], b[1] - 0.039, b[2], 0.15 * sz, 0.115 * sz, 0.15 * sz, dark, 6)
      beam(
        pt(i * 0.24, 0.75, 0),
        pt(i * 0.37, 0.49, -stride * i),
        sz * 0.102,
        coat,
      )
      ball(i * 0.37, 0.47, -stride * i, 0.1, 0.105, 0.102, 0xffbd88, 5)
      ball(i * 0.25, 1.55, 0, 0.127, ear, 0.127, av === 6 ? dark : hood)
      if (ear > 0.3) ball(i * 0.25, 1.63, 0.088, 0.07, 0.18, 0.07, 0xfa9985)
    }
    ball(0, 0.62, 0, 0.345, 0.407, 0.316, coat)
    ball(0, 0.88, 0, 0.38, 0.12, 0.38, 0xef4c2e)
    ball(0, 1.27, 0, 0.492, 0.476, 0.49, hood, 9)
    ball(0, 1.19, 0.21, 0.398, 0.345, 0.347, dark)
    ball(0, 1.14, 0.3, 0.35, 0.267, 0.32, 0xffcd9a, 9)
    for (let i of [-1, 1]) {
      ball(i * 0.14, 1.17, 0.588, 0.046, 0.072, 0.046, 0x372232, 5)
      ball(i * 0.207, 1.08, 0.548, 0.044, 0.032, 0.042, 0xfa795d, 5)
    }
    if (av === 0) {
      beam(pt(0, 1.66, 0), pt(0, 1.95, 0), 0.032 * sz, 0x488443)
      for (let i of [-1, 1])
        beam(
          pt(0, 1.89, 0),
          pt(i * 0.19, 2.04, 0),
          0.085 * sz,
          0x80ca30,
          5,
          0.045 * sz,
        )
    }
  }
  return { villager }
}
