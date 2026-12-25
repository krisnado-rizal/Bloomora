// Low-poly orthographic renderer. Static geometry and its directional shadow map
// are cached separately from moving characters, the mill, birds and waves.
const World = (() => {
  const canvas = $('#land'),
    ctx = canvas.getContext('2d', { alpha: false })
  const { cos, sin, PI, max, min, sqrt, abs, hypot, round, floor } = Math,
    tau = 2 * PI,
    clamp = (x, a, b) => max(a, min(b, x))
  let W,
    H,
    scale,
    yaw = -0.08,
    zoom = 1,
    cx,
    cy,
    ca,
    sa,
    focusX = 0,
    focusZ = 0,
    targetFocusX = 0,
    targetFocusZ = 0,
    renderFocusX = 0,
    renderFocusZ = 0,
    bakedX = 0,
    bakedZ = 0,
    depthBias = 0,
    pitch = 0.675,
    cp = sqrt(1 - pitch * pitch)
  let pixels,
    depth,
    frame,
    base,
    baseDepth,
    panBuf,
    panDepth,
    panW = 0,
    panH = 0,
    panPadX = 0,
    panPadY = 0,
    baking = false,
    dirty = true,
    world = [],
    mesh,
    shadow = new Float32Array(1024 * 1024),
    seed = 123,
    bounds = [],
    hills = []
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const pick = (a) => a[floor(rand() * a.length)]
  const color = (c, f) =>
    ((min(255, (c >> 16) * f) | 0) << 16) |
    ((min(255, ((c >> 8) & 255) * f) | 0) << 8) |
    min(255, (c & 255) * f) |
    0
  // #region Geometri dan warna
  function pack(c) {
    return (0xff000000 | ((c & 255) << 16) | (c & 65280) | (c >> 16)) >>> 0
  }
  function face(a, b, c, col, center) {
    let dx = b[0] - a[0],
      dy = b[1] - a[1],
      dz = b[2] - a[2],
      ex = c[0] - a[0],
      ey = c[1] - a[1],
      ez = c[2] - a[2]
    let x = dy * ez - dz * ey,
      y = dz * ex - dx * ez,
      z = dx * ey - dy * ex
    let f = 1
    if (center) {
      let norm = sqrt(x * x + y * y + z * z)
      if (norm < 0.0000001) return
      if (
        x * (a[0] - center[0]) +
          y * (a[1] - center[1]) +
          z * (a[2] - center[2]) <
        0
      )
        norm = -norm
      x /= norm
      y /= norm
      z /= norm
      f =
        0.78 +
        0.12 * y +
        0.245 * max(0, -x * 0.56 + y * 0.76 + z * 0.34) +
        0.05 * z
    }
    let lit = color(col, f),
      shade = color(col, 0.655 + max(0, y) * 0.06)
    shade = min(255, (shade & 255) + 17) | (shade & 0xffff00)
    mesh.push([
      a,
      b,
      c,
      pack(lit),
      pack(shade),
      construction ? center?.[1] : undefined,
    ])
  }
  function strip(A, B, c, o) {
    for (let i = 0; i < A.length; i++) {
      let j = (i + 1) % A.length
      face(A[i], B[i], B[j], c, o)
      face(A[i], B[j], A[j], c, o)
    }
  }
  function cap(A, c, o) {
    for (let i = 2; i < A.length; i++) face(A[0], A[i - 1], A[i], c, o)
  }
  function box(x, y, z, w, h, d, col, rot = 0) {
    let a = cos(rot),
      b = sin(rot),
      O = [x, y, z]
    let r = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([u, v]) => [
      x + (w * u * a - d * v * b) / 2,
      y - h / 2,
      z + (d * v * a + w * u * b) / 2,
    ])
    let s = r.map((q) => [q[0], q[1] + h, q[2]])
    strip(r, s, col, O)
    cap(s, col, O)
    cap(r, col, O)
  }
  function ring(x, y, z, w, d, n, angle = 0) {
    return Array.from({ length: n }, (_, i) => [
      x + w * cos((i * tau) / n + angle),
      y,
      z + d * sin((i * tau) / n + angle),
    ])
  }
  function cyl(x, y, z, b, t, h, col, n = 8, ratio = 1) {
    let r = ring(x, y, z, b, b * ratio, n),
      s = ring(x, y + h, z, t, t * ratio, n),
      o = [x, y + h / 2, z]
    strip(r, s, col, o)
    cap(s, col, o)
    cap(r, col, o)
  }
  function orb(x, y, z, w, h, d, col, n = 7) {
    let o = [x, y, z],
      r
    for (let [v, u, rot] of [
      [-0.92, 0.38, 0],
      [-0.36, 0.94, 0.37],
      [0.37, 0.96, 0],
      [0.91, 0.43, 0.38],
    ]) {
      let s = ring(x, y + h * v, z, w * u, d * u, n, rot)
      if (r) strip(r, s, col, o)
      else cap(s, col, o)
      r = s
    }
    cap(r, col, o)
  }
  function beam(a, b, r, c, n = 5, end = r) {
    let [x, y, z] = b.map((v, i) => v - a[i]),
      len = hypot(x, y, z) || 1
    x /= len
    y /= len
    z /= len
    let l = hypot(x, y),
      u = l ? y / l : 1,
      v = l ? -x / l : 0
    const edge = (p, s) =>
      Array.from({ length: n }, (_, i) => {
        let t = (tau * i) / n,
          g = cos(t) * s,
          h = sin(t) * s
        return [
          p[0] + u * g - z * v * h,
          p[1] + v * g + z * u * h,
          p[2] + (x * v - y * u) * h,
        ]
      })
    let A = edge(a, r),
      B = edge(b, end),
      o = a.map((q, i) => (q + b[i]) * 0.5)
    strip(A, B, c, o)
    cap(A, c, o)
    cap(B, c, o)
  }
  function disc(x, y, z, w, d, c, n = 12) {
    cap(ring(x, y, z, w, d, n), c)
  }
  // #endregion

  // #region Kamera, rasterisasi dan bayangan
  function project(q) {
    let x = q[0] - renderFocusX,
      z = q[2] - renderFocusZ,
      r = sa * x + ca * z
    return [
      cx + scale * (ca * x - sa * z),
      cy + scale * (r * pitch - cp * q[1]),
      r * cp + q[1] * pitch + depthBias,
    ]
  }
  function unproject(x, y, h = 0) {
    let a = (x - cx) / scale,
      b = ((y - cy) / scale + cp * h) / pitch
    return [renderFocusX + ca * a + sa * b, renderFocusZ - sa * a + ca * b]
  }
  function screenAt(qx, qz, fx, fz) {
    let x = qx - fx,
      z = qz - fz,
      r = sa * x + ca * z
    return [cx + scale * (ca * x - sa * z), cy + scale * r * pitch]
  }
  function worldShift(dxScreen, dyScreen) {
    let a = dxScreen / scale,
      b = dyScreen / (scale * pitch)
    return [ca * a + sa * b, -sa * a + ca * b]
  }
  function snapFocus() {
    targetFocusX = renderFocusX = focusX
    targetFocusZ = renderFocusZ = focusZ
    depthBias = 0
  }
  function sun(q) {
    return [
      512 + ((q[0] + q[1] * 0.72) * 30) / landScale,
      512 + ((q[2] - q[1] * 0.45) * 30) / landScale,
      q[1],
    ]
  }
  // Per-pixel depth test, barycentric interpolation of shadow coordinates.
  function scan(a, b, c, t, pass, light) {
    let w = pass ? 1024 : baking ? panW : W,
      h = pass ? 1024 : baking ? panH : H,
      zbuf = pass ? shadow : baking ? panDepth : depth,
      out = baking ? panBuf : pixels
    let x0 = max(0, Math.ceil(min(a[0], b[0], c[0]))),
      x1 = min(w - 1, floor(max(a[0], b[0], c[0])))
    let y0 = max(0, Math.ceil(min(a[1], b[1], c[1]))),
      y1 = min(h - 1, floor(max(a[1], b[1], c[1])))
    if (x0 > x1 || y0 > y1) return
    let d = b[0] - a[0],
      e = b[1] - a[1],
      g = c[0] - a[0],
      f = c[1] - a[1],
      det = d * f - e * g
    if (abs(det) < 0.00001) return
    let ux = f / det,
      uy = -g / det,
      vx = -e / det,
      vy = d / det,
      dz = b[2] - a[2],
      ez = c[2] - a[2],
      A,
      B,
      C
    if (light) {
      A = sun(t[0])
      B = sun(t[1])
      C = sun(t[2])
      for (let i = 0; i < 3; i++) {
        B[i] -= A[i]
        C[i] -= A[i]
      }
    }
    for (let y = y0; y <= y1; y++) {
      let u = (x0 - a[0]) * ux + (y - a[1]) * uy,
        v = (x0 - a[0]) * vx + (y - a[1]) * vy
      for (let x = x0, k = y * w + x0; x <= x1; x++, k++, u += ux, v += vx) {
        if (u < -0.000001 || v < -0.000001 || u + v > 1.000001) continue
        let z = a[2] + u * dz + v * ez
        if (z <= zbuf[k]) continue
        zbuf[k] = z
        if (pass) continue
        let col = t[3]
        if (light) {
          let X = round(A[0] + u * B[0] + v * C[0]),
            Y = round(A[1] + u * B[1] + v * C[1])
          if (shadow[Y * 1024 + X] > A[2] + u * B[2] + v * C[2] + 0.065)
            col = t[4]
        }
        out[k] = col
      }
    }
  }
  function draw(list, pass = false, light = false) {
    const projectFn = pass ? sun : project
    for (let t of list)
      scan(projectFn(t[0]), projectFn(t[1]), projectFn(t[2]), t, pass, light)
  }
  function resize() {
    let res = min(
      db.eco ? 1 : 1.65,
      Math.max(1.12, devicePixelRatio),
      sqrt((db.eco ? 620000 : 1680000) / (innerWidth * innerHeight)),
    )
    W = canvas.width = round(innerWidth * res)
    H = canvas.height = round(innerHeight * res)
    frame = ctx.createImageData(W, H)
    pixels = new Uint32Array(frame.data.buffer)
    depth = new Float32Array(W * H)
    base = new Uint32Array(W * H)
    baseDepth = new Float32Array(W * H)
    const padRatio = db.eco ? 0.3 : 0.42
    panPadX = min(round(W * padRatio), db.eco ? 320 : 520)
    panPadY = min(round(H * padRatio), db.eco ? 220 : 360)
    panW = W + panPadX * 2
    panH = H + panPadY * 2
    panBuf = new Uint32Array(panW * panH)
    panDepth = new Float32Array(panW * panH)
    camera()
  }
  function camera() {
    ca = cos(yaw)
    sa = sin(yaw)
    // Keep the expanded village visible at the default zoom on portrait screens.
    scale =
      (min(
        W / (panorama ? 30 : lots.length > 5 ? 24 : 17.4),
        max(W / 32.6, H / 23.8),
      ) *
        zoom) /
      landScale
    if (panorama) scale = (min(W / 32, H / 21) * zoom) / landScale
    cx = W * (innerWidth < 900 ? 0.5 : 0.465)
    cy = H * (innerWidth <= 780 && innerHeight > 570 ? 0.541 : 0.505)
    if (construction) {
      const l = lots[construction.i]
      focusX = l.x
      focusZ = l.z
      scale = min(W / 8.25, H / 7.65)
      cy = H * 0.592
      cx = W * 0.5
    }
    snapFocus()
    if (journey) journey.backdrop = false
    dirty = true
  }
  function rebuild() {
    seed = 662
    mesh = world = []
    bounds = []
    hills = []
    terrain()
    village()
    shadow.fill(-1e4)
    draw(world, true)
    dirty = true
  }
  function bake() {
    bakedX = renderFocusX = focusX
    bakedZ = renderFocusZ = focusZ
    depthBias = 0
    panDepth.fill(-1e4)
    panBuf.fill(pack(0x40baca))
    baking = true
    cx += panPadX
    cy += panPadY
    draw(world, false, true)
    cx -= panPadX
    cy -= panPadY
    baking = false
    dirty = false
  }
  function blitPan() {
    if (dirty) bake()
    let dfx = focusX - bakedX,
      dfz = focusZ - bakedZ
    let dr = sa * dfx + ca * dfz
    let sx = round(-scale * (ca * dfx - sa * dfz)),
      sy = round(-scale * pitch * dr)
    if (abs(sx) > panPadX || abs(sy) > panPadY) {
      bake()
      sx = sy = 0
    }
    const a = -sx / scale,
      b = -sy / (scale * pitch)
    renderFocusX = bakedX + ca * a + sa * b
    renderFocusZ = bakedZ - sa * a + ca * b
    depthBias = b * cp
    const ox = panPadX - sx,
      oy = panPadY - sy
    for (let y = 0; y < H; y++) {
      const src = (y + oy) * panW + ox
      const dst = y * W
      pixels.set(panBuf.subarray(src, src + W), dst)
      depth.set(panDepth.subarray(src, src + W), dst)
    }
  }
  // #endregion

  // #region Medan dan tata letak pulau
  const wood = 0xab6038,
    oak = 0xe99d50,
    dark = 0x77402d,
    cream = 0xffedba,
    white = 0xfff8dd,
    blue = 0x42779d,
    red = 0xeb5535,
    stone = 0x98acac
  function radius(t) {
    return (
      1 +
      0.032 * sin(7 * t) +
      0.034 * cos(5 * t) +
      0.02 * cos(13 * t + 0.4) +
      0.012 * sin(19 * t)
    )
  }
  function edge(x, z) {
    return (
      hypot(x / 13.5, z / 9.8) /
      landScale /
      radius(Math.atan2(z / 9.8, x / 13.5))
    )
  }
  function terrain() {
    // tinted open sea with gradual bands of shallower water
    let R, prev
    const N = 90
    for (let [r, h, col] of [
      [4, -1, 0x2ea5c5],
      [2.3, -0.99, 0x3ab5cb],
      [1.57, -0.98, 0x41c6d4],
      [1.33, -0.97, 0x55d5d5],
      [1.21, -0.96, 0x75e1d3],
      [1.14, -0.95, 0xb2f5df],
      [1.128, -0.94, 0xf9ffdf],
      [1.12, -0.88, 0xfcdf96],
      [1.055, -0.61, 0xffe09c],
      [1.012, -0.58, 0xffe4aa],
      [1.004, -0.2, 0xbb8560],
      [1.014, -0.18, 0x94673d],
      [1.012, -0.05, 0x71b94a],
      [1, 0, 0x95d658],
    ]) {
      R = Array.from({ length: N }, (_, i) => {
        let t = (i * tau) / N,
          k = r * radius(t) * landScale
        return [13.5 * cos(t) * k, h, 9.8 * sin(t) * k]
      })
      if (prev)
        for (let i = 0; i < N; i++) {
          let j = (i + 1) % N,
            shade = col === 0xbb8560 ? [0, -0.7, 0] : null,
            c = color(col, 0.988 + rand() * 0.023)
          face(R[i], prev[i], prev[j], c, shade)
          face(R[i], prev[j], R[j], c, shade)
        }
      prev = R
    }
    for (let i = 0; i < N; i++) face([0, 0, 0], R[i], R[(i + 1) % N], 0x99d557)
    // Paths converge at the plaza.
    for (let [x, z, r, fromX = 0, fromZ = 0] of [
      [-11 * landScale, 1, 1],
      [12.9 * landScale, 0.7, 1],
      [0.4, 9.4 * landScale, 1],
      [0.1, -8.9 * landScale, 1],
      ...lots.map((l, i) => {
        const start = lots[[0, 0, 0, 0, 0, 0, 2, 4, 1, 0, 3, 2, 4, 3, 1][i]]
        return [
          l.x,
          l.z + 1.23,
          0.78,
          i < 5 ? 0 : start.x,
          i < 5 ? 0 : start.z + 1.15,
        ]
      }),
    ]) {
      for (let i = 0; i <= 38; i++) {
        let u = i / 38,
          X = fromX + (x - fromX) * u + sin(u * 6) * 0.32,
          Z = fromZ + (z - fromZ) * u + 0.5 + cos(u * 6) * 0.21
        if (edge(X, Z) > 0.998) continue
        disc(X, 0.012, Z, 0.71 * r, 0.7 * r, 0xeec16d)
        disc(X, 0.018, Z, 0.635 * r, 0.63 * r, 0xffda88)
        if (i % 3 === 0)
          disc(
            X + rand() - 0.5,
            0.024,
            Z + rand() - 0.5,
            0.095,
            0.065,
            pick([0xf2be68, 0xfbe4a3]),
            6,
          )
      }
    }
    disc(0, 0.026, 0.6, 1.7, 1.5, 0xffda88, 20)
    for (let i = 0; i < 880; i++) {
      let x = (rand() * 28 - 14) * landScale,
        z = (rand() * 20 - 10) * landScale
      if (edge(x, z) > 0.985 || abs(x) < 1.1 || abs(z - 0.65) < 1.05) continue
      disc(
        x,
        0.006,
        z,
        0.05 + rand() * 0.32,
        0.04 + rand() * 0.16,
        pick([0x92ce52, 0x8ece4d, 0xb0df62, 0xa4da56]),
        6,
      )
      if (i % 5 === 0) {
        let c = pick([0xffed8c, 0xffac73, 0xfffcdd, 0xffffda, 0xe898eb])
        for (let j = 0; j < 3; j++) {
          let u = x + rand() * 0.35,
            v = z + rand() * 0.27
          if (edge(u, v) < 0.99) cyl(u, 0.018, v, 0.055, 0.08, 0.075, c, 5)
        }
      }
    }
    for (let i = 0; i < 85; i++) {
      let t = rand() * tau,
        r = (1.13 + rand() * 0.53) * landScale,
        x = 13.5 * r * cos(t),
        z = 9.8 * r * sin(t),
        q = rand() * 0.46 + 0.14
      if (abs(x) < 3 && z > 0) continue
      disc(x, -0.91, z, q * 1.35, q, 0xa7f2e8)
      orb(
        x,
        -0.87,
        z,
        q,
        q * 0.78,
        q * 0.87,
        pick([0x77959b, 0x78979c, 0x9ebbb1]),
        5,
      )
    }
    // The pier unlocks alongside the market.
    if (!p.built[4]) return
    for (let i = 0; i < 14; i++)
      box(
        0.35,
        -0.02,
        9.4 * landScale + i * 0.31,
        1.9 + rand() * 0.09,
        0.2,
        0.28,
        i % 2 ? oak : 0xd58842,
      )
    for (let x of [-0.55, 1.25])
      for (let z of [9.5, 11.2, 13.45])
        cyl(x, -0.95, z + 9.4 * (landScale - 1), 0.13, 0.12, 1.33, wood, 8)
  }
  function tree(x, z, h, type = 0) {
    const trunk = h * 0.155
    bounds.push([x, z, trunk + 0.08])
    disc(x, 0.033, z, h * 0.36, h * 0.28, 0x70ae44)
    cyl(x, 0, z, trunk * 0.66, trunk * 0.37, h * 0.7, wood, 7)
    if (type === 1) {
      for (let i = 0; i < 3; i++)
        cyl(
          x,
          h * (0.18 + i * 0.215),
          z,
          h * (0.33 - i * 0.055),
          0.02,
          h * 0.43,
          [0x238460, 0x3baf65, 0x6dca5d][i],
          8,
        )
    } else {
      let pal =
        type === 2
          ? [0xeb729b, 0xff98bf, 0xffb5cc]
          : type === 3
            ? [0xd78624, 0xffac32, 0xffd153]
            : [0x47a03d, 0x74c73d, 0x98d638]
      orb(x, h * 0.59, z, h * 0.38, h * 0.32, h * 0.36, pal[0], 7)
      orb(
        x - h * 0.19,
        h * 0.71,
        z + h * 0.09,
        h * 0.26,
        h * 0.23,
        h * 0.28,
        pal[1],
        6,
      )
      orb(x + h * 0.115, h * 0.8, z, h * 0.32, h * 0.29, h * 0.32, pal[2], 7)
      if (type === 0)
        for (let i = 0; i < 4; i++)
          orb(
            x + h * (rand() - 0.5) * 0.45,
            h * (0.49 + rand() * 0.27),
            z + 0.31 * h,
            0.115,
            0.12,
            0.115,
            red,
            5,
          )
    }
  }
  function fence(x, z, n, dir = 1) {
    for (let i = 0; i <= n; i++) {
      let a = x + dir * i * 0.7,
        b = z + (1 - dir) * i * 0.7
      box(a, 0.31, b, 0.145, 0.6, 0.15, wood)
      box(a, 0.625, b, 0.17, 0.07, 0.17, oak)
      if (i < n)
        for (let h of [0.21, 0.46])
          box(
            a + dir * 0.35,
            h,
            b + (1 - dir) * 0.35,
            dir * 0.7 + 0.08,
            0.12,
            (1 - dir) * 0.7 + 0.08,
            0xf4ad5f,
          )
    }
  }
  function lamp(x, z) {
    cyl(x, 0, z, 0.08, 0.06, 1.4, dark)
    box(x, 1.35, z, 0.34, 0.42, 0.34, 0xffdd6d)
    cyl(x, 1.56, z, 0.35, 0.05, 0.24, blue, 4)
    box(x, 1.1, z, 0.4, 0.08, 0.4, dark)
  }
  const nearLot = (x, z) =>
    lots.some((l) => abs(l.x - x) < 2.4 && abs(l.z - z) < 2.15) ||
    p.decor.some((d) => hypot(x - d.x, z - d.z) < 1.24)
  function village() {
    for (let i = 0; i < 55; i++) {
      let t = (tau * i) / 55,
        r = (0.86 + rand() * 0.1) * landScale,
        x = 13.5 * cos(t) * r * radius(t),
        z = 9.8 * sin(t) * r * radius(t)
      if (
        nearLot(x, z) ||
        abs(z - 0.6) < 1.16 ||
        (abs(x) < 2.25 && z > 0) ||
        (abs(x) < 2 && z < 0)
      )
        continue
      if (i % 4 !== 1)
        tree(
          x,
          z,
          (z > 4 ? 1.4 : 2.1) + rand() * 1.25,
          pick([1, 0, 0, 1, 1, 0, 2]),
        )
      else orb(x, 0.4, z, 0.68, 0.7, 0.75, stone, 6)
    }
    for (let [x, z, h, t] of [
      [-8.8, -2.3, 3.6, 2],
      [-3.2, -6.8, 3, 1],
      [4.2, -5.7, 2.8, 0],
      [8.9, -3.7, 3.3, 1],
      [7.4, 3, 3.2, 2],
      [-9.6, 3.2, 2.7, 1],
      [-3, 6.5, 2.3, 0],
    ])
      if (!nearLot(x, z)) tree(x, z, h, t)
    for (let i = 0; i < 110; i++) {
      let t = i * 0.372,
        r = (0.7 + rand() * 0.28) * landScale,
        x = 13.5 * r * cos(t),
        z = 9.8 * r * sin(t)
      if (nearLot(x, z) || abs(z - 0.65) < 1.1 || abs(x) < 1.3) continue
      orb(
        x,
        0.18,
        z,
        0.41,
        0.37,
        0.39,
        pick([0x5cac3c, 0x67bb42, 0xa9d843, 0x40994e]),
        5,
      )
    }
    if (p.built[0]) fence(-8.4, -0.8, 4)
    if (p.built[2]) fence(4.7, -4.4, 5)
    if (p.built[4]) fence(5.6, 6.25, 4)
    if (p.built[3]) fence(-6.8, 6.2, 4)
    if (p.built[0]) lamp(-2.25, -1.75)
    if (p.built[2]) lamp(3.65, 0.1)
    if (p.built[3]) lamp(-1.4, 4.3)
    lots.forEach((l, i) => {
      seed = 1929 + i * 771
      if (construction?.i === i) {
        const baseMesh = mesh
        mesh = []
        plot(i)
        let top = 0
        // Faces from one solid share a centre so each solid arrives intact.
        construction.parts = mesh.map((triangle) => {
          const y =
            triangle[5] ??
            (triangle[0][1] + triangle[1][1] + triangle[2][1]) / 3
          top = max(top, y)
          return { triangle, y }
        })
        construction.top = top
        mesh = baseMesh
      } else plot(i)
    })
    for (let a of p.decor) decor(a)
  }

  // Build model functions once. They draw into the current mesh.
  const { wildSite, wildMotion } = createNatureModels({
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
  })
  const { plot, landmark, decor, rigWheel, boards, cloth } =
    createBuildingsModels({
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
    })
  const { villager } = createCharactersModels({
    beam,
    dark,
    disc,
    orb,
    red,
    white,
    wood,
  })
  const { ship } = createShipModels({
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
  })
  // #endregion

  // #region Animasi lingkungan dan posisi kapal
  let loc = { x: 0, z: 0.84, head: 0 },
    route = [],
    destination = null,
    keys = new Set(),
    slots = [],
    pointer = null
  let sparks = [],
    ticks = 0,
    stamp = ''
  const mooring = (height = 0) => [
    -8.24 * landScale,
    -0.89 + height * landScale,
    10.31 * landScale,
  ]
  function ambient(t) {
    wildMotion(t)
    let { x, z } = lots[1]
    if (construction?.i !== 1 && p.built[1] && damage(1) < 2) {
      for (let i = 0; i < 4; i++) {
        let a = t * 0.54 + (i * PI) / 2
        let pt = (u, r) => [
          x + r * cos(a) - u * sin(a),
          2.47 + r * sin(a) + u * cos(a),
          z + 1.29,
        ]
        beam(pt(0, 0), pt(0, 1.73), 0.065, wood)
        beam(pt(0.16, 0.54), pt(0.16, 1.68), 0.165, white, 4, 0.23)
      }
      orb(x, 2.47, z + 1.35, 0.225, 0.225, 0.16, oak)
    }
    for (let i of [0, 2])
      if (construction?.i !== i && p.built[i] && damage(i) < 1)
        for (let j = 0; j < 3; j++) {
          let v = (t * 0.32 + j / 3) % 1,
            r = 0.16 + v * 0.13
          orb(
            lots[i].x + 1.05 + v * v * 0.85,
            (i === 0 ? 4.39 : 3.94) + v * 1.38,
            lots[i].z - 0.3,
            r,
            r,
            r,
            0xfdf8df,
            5,
          )
        }
    seed = 402
    for (let i = 0; i < (db.eco ? 70 : 150); i++) {
      let x = (rand() * 43 - 21.5) * landScale,
        z = (rand() * 32 - 16) * landScale
      if (edge(x, z) < 1.125) continue
      let u = sin(t * 1.6 + i)
      box(
        x + u * 0.13,
        -0.832 + u * 0.06,
        z,
        0.25 + u * 0.174,
        0.01,
        0.052,
        i % 2 ? 0x95e9ea : 0xcbfdf1,
        -yaw,
      )
    }
    // The moored boat uses the same geometry as the ship in the story.
    const [dockX, water, dockZ] = mooring(),
      size = landScale * 1.05
    const start = mesh.length
    ship(t, 7, mesh)
    const rot = 0.32 + 0.024 * sin(t * 0.69),
      cc = cos(rot),
      ss = sin(rot)
    for (let k = start; k < mesh.length; k++) {
      const q = mesh[k]
      for (let i = 0; i < 3; i++) {
        const [x, y, z] = q[i]
        q[i] = [
          dockX + size * (cc * x - ss * z),
          water + size * y,
          dockZ + size * (ss * x + cc * z),
        ]
      }
    }
    for (let j = 0; j < 29; j++) {
      const a = t * 0.45 + (tau * j) / 29
      const x = 3.35 * cos(a),
        z = 1.16 * sin(a)
      disc(
        dockX + size * (cc * x - ss * z),
        -0.885,
        dockZ + size * (ss * x + cc * z),
        size * (0.13 + 0.065 * sin(a * 4 + t)),
        0.047 * size,
        j % 2 ? 0xe0fff5 : 0x9aeade,
        6,
      )
    }
    for (let i = 0; i < 5; i++) {
      let x = ((t * 1.26 + i * 7) % 36) - 18,
        z = sin(t * 0.34 + i * 2) * 9,
        y = 5.1 + sin(i + t * 0.73) * 0.45
      for (let s of [-1, 1])
        beam(
          [x, y, z],
          [x + s * 0.36, y + 0.18 * sin(5 * t + i), z - 0.12],
          0.078,
          white,
          4,
          0.023,
        )
    }
    for (let i = 0; i < p.members.length && i < (db.eco ? 2 : 7); i++)
      if (i !== p.active) {
        const gathering = liveMeeting()
        if (gathering && gathering.attendees.includes(i)) {
          let n = gathering.attendees.indexOf(i),
            a = ((n + 0.5) * tau) / gathering.attendees.length
          villager(
            lots[0].x + 1.7 * sin(a),
            lots[0].z +
              (gathering.place ? 1.95 : 0) +
              (gathering.place ? 0.5 : 1.15) * cos(a),
            p.members[i].av,
            PI + a,
            false,
            t,
            0.7,
          )
          continue
        }
        let k = (i + 1) % 5,
          l = lots[k],
          dx = sin(t * 0.69 + i)
        villager(
          l.x + dx * 0.91,
          l.z + 1.95,
          p.members[i].av,
          cos(t * 0.69 + i) > 0.0 ? 1.05 : -1.05,
          abs(dx) < 0.93,
          t,
          0.666,
        )
      }
    villager(
      loc.x,
      loc.z,
      me.av,
      loc.head,
      route.length > 0 || keys.size || !!pointer,
      t,
      1.145,
    )
    for (let i = 0; i < route.length; i += 3) {
      let q = route[i]
      disc(q[0], 0.092, q[1], 0.083, 0.083, 0xfffce1, 6)
    }
    for (let q of sparks) {
      let v = t - q.start
      if (v >= 0 && v < 1.5)
        box(
          q.x + q.vx * v,
          q.h + v * (5 - 4 * v),
          q.z + q.vz * v,
          0.15,
          0.16,
          0.13,
          q.c,
          t * 4,
        )
    }
    sparks = sparks.filter((q) => t - q.start < 1.5)
    if (placing !== null && preview) {
      let { x, z } = preview
      disc(x, 0.083, z, 0.78, 0.78, canPlace(x, z) ? 0xfaf8a4 : red)
      const n = bounds.length
      decor({ x, z, j: placing })
      bounds.length = n
    }
  }
  function burst(i) {
    let l = lots[i] || loc
    for (let k = 0; k < 55; k++)
      sparks.push({
        x: l.x,
        z: l.z,
        h: 1 + Math.random() * 1.7,
        vx: Math.random() * 6 - 3,
        vz: Math.random() * 6 - 3,
        c: pick([0xffeb4d, 0xff734c, 0xfffae0, 0xf689d5]),
        start: performance.now() / 1000,
      })
  }

  // #endregion

  // #region Pergerakan dan jalur pemain
  const blocked = (x, z) =>
    edge(x, z) > 0.97 ||
    lots.some((l) => Math.abs(l.x - x) < 1.68 && Math.abs(l.z - z) < 1.31) ||
    bounds.some(([a, b, r]) => (x - a) ** 2 + (z - b) ** 2 < r * r) ||
    p.decor.some((a) => (a.x - x) ** 2 + (a.z - z) ** 2 < 0.36)
  let lastTick = 0
  function path(x, z) {
    lastTick = performance.now()
    let queue = [[loc.x, loc.z, null]],
      seen = new Set(),
      best = queue[0],
      dist = 1e9
    for (let i = 0; i < queue.length; i++) {
      let q = queue[i],
        d = hypot(q[0] - x, q[1] - z)
      if (d < dist) {
        dist = d
        best = q
        if (d < 0.22) break
      }
      for (let [a, b] of [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
        [1, 1],
        [-1, -1],
        [-1, 1],
        [1, -1],
      ]) {
        let X = round(q[0] * 3) + a,
          Z = round(q[1] * 3) + b,
          k = X * 1000 + Z
        if (!seen.has(k)) {
          seen.add(k)
          if (!blocked(X / 3, Z / 3)) queue.push([X / 3, Z / 3, q])
        }
      }
    }
    route = []
    while (best[2]) {
      route.unshift([best[0], best[1]])
      best = best[2]
    }
  }
  function visit(i, id) {
    if (!lots[i]) return
    closeModal()
    if (page !== 0) go(0)
    let l = lots[i]
    destination = { i, id }
    path(l.x, l.z + 1.67)
  }
  function move(dt) {
    if (doc.open || page || future || panorama) return
    let dx = (keys.has('d') ? 1 : 0) - (keys.has('a') ? 1 : 0),
      dz = (keys.has('s') ? 1 : 0) - (keys.has('w') ? 1 : 0)
    if (pointer) {
      dx = pointer.x
      dz = pointer.y
    }
    let x = ca * dx + sa * dz,
      z = -sa * dx + ca * dz,
      step = dt * 5.2
    if (x || z) {
      route = []
      destination = null
    } else if (route.length) {
      // Travel in world units per second even on throttled frames.
      const now = performance.now()
      let budget = (now - lastTick) * 0.007
      lastTick = now
      while (route.length) {
        let q = route[0],
          a = q[0] - loc.x,
          b = q[1] - loc.z,
          d = hypot(a, b)
        if (d > 0.001) loc.head = Math.atan2(a, b)
        if (d > budget) {
          loc.x += (a * budget) / d
          loc.z += (b * budget) / d
          break
        }
        loc.x = q[0]
        loc.z = q[1]
        route.shift()
        budget -= d
      }
    }
    if (!route.length && destination) {
      let { i, id } = destination
      destination = null
      if (atSite(i)) {
        if (id === 'council') councilArrival()
        else if (id)
          (missionIsland() ? arrivalFor : detail)(
            p.tasks.find((a) => a.id === id),
          )
        else building(i)
      } else toast(t('Jalur terhalang', 'Path blocked'))
    }
    if (x || z) {
      loc.head = Math.atan2(x, z)
      let s = step / hypot(x, z)
      if (!blocked(loc.x + x * s, loc.z + z * s)) {
        loc.x += x * s
        loc.z += z * s
      } else if (!blocked(loc.x + x * s, loc.z)) loc.x += x * s
      else if (!blocked(loc.x, loc.z + z * s)) loc.z += z * s
    }
    updateCamera(dt)
  }
  function followTarget(snap = false) {
    if (construction || future || panorama || journey || !W || !H) return
    const [tx, ty] = screenAt(loc.x, loc.z, targetFocusX, targetFocusZ)
    let dx = 0,
      dy = 0
    if (db.cam === 'center') {
      dx = tx - W * 0.5
      dy = ty - H * 0.52
    } else {
      const minX = W * 0.32,
        maxX = W * 0.68,
        minY = H * 0.3,
        maxY = H * 0.68
      if (tx < minX) dx = tx - minX
      else if (tx > maxX) dx = tx - maxX
      if (ty < minY) dy = ty - minY
      else if (ty > maxY) dy = ty - maxY
    }
    if (dx || dy) {
      const [dfx, dfz] = worldShift(dx, dy)
      targetFocusX += dfx
      targetFocusZ += dfz
    }
    if (snap) {
      focusX = targetFocusX
      focusZ = targetFocusZ
    }
  }
  function updateCamera(dt) {
    if (construction || future || panorama || journey) return
    followTarget(false)
    const dist = hypot(targetFocusX - focusX, targetFocusZ - focusZ)
    if (dist < 0.002) {
      focusX = targetFocusX
      focusZ = targetFocusZ
      return
    }
    const reduced =
      typeof matchMedia === 'function' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches
    const blend = reduced ? 1 : 1 - Math.exp(-8.5 * dt)
    focusX += (targetFocusX - focusX) * blend
    focusZ += (targetFocusZ - focusZ) * blend
  }
  function atSite(i) {
    return hypot(loc.x - lots[i].x, loc.z - lots[i].z) < 2.54
  }
  function control(k) {
    if (k === 'left' || k === 'right') yaw += ((k === 'left' ? 1 : -1) * PI) / 4
    if (k === 'in' || k === 'out')
      zoom = clamp(
        zoom * (k === 'in' ? 1.24 : 1 / 1.24),
        innerWidth < 780 ? 0.49 : 0.77,
        1.9,
      )
    if (k === 'home') {
      zoom = 1
      yaw = -0.08
    }
    focusX = k === 'home' ? 0 : loc.x
    focusZ = k === 'home' ? 0.19 : loc.z - 0.65
    camera()
  }
  function placeLabels() {
    for (let i = 0; i < slots.length; i++) {
      let el = slots[i],
        l = lots[+el.dataset.plot],
        q =
          missionIsland() && +el.dataset.plot === 4
            ? mooring(shipMask() & 4 ? 6.22 : 3.33)
            : l
              ? [l.x, height(+el.dataset.plot), l.z]
              : [loc.x, 2.36, loc.z]
      let [x, y] = project(q)
      const small = innerWidth <= 1050 && +el.dataset.plot >= 5,
        border = l ? ((small ? 6 : 25) * W) / innerWidth : 0
      const visible = x > border && x < W - border && y > 12 && y < H - 20
      el.hidden = !visible || !!(l && placing !== null)
      if (l) {
        const margin = ((small ? 19 : 49) * W) / innerWidth
        x = clamp(x, margin, W - margin)
      }
      if (visible)
        el.style.transform =
          'translate(' +
          round((x * innerWidth) / W) +
          'px,' +
          round((y * innerHeight) / H) +
          'px) translate(-50%,-100%)'
    }
  }
  function height(i) {
    if (missionIsland() && atStation(i).some((a) => a.s === 2) && !damage(i))
      return 2.75
    if (i >= 5)
      return p.built[i] ? (damage(i) >= 2 ? 1.7 : lots[i].height + 0.44) : 3.15
    if (!p.built[i]) return [2.98, 3.86, 3.05, 2.23, 2.63][i]
    return damage(i) >= 2 ? 1.6 : [4.63, 4.77, 4.1, 2.96, 3.71][i]
  }
  // #endregion

  // #region Frame, input dan sinkronisasi
  function frameLoop(now) {
    requestAnimationFrame(frameLoop)
    if (portOpen || document.hidden || now - ticks < (db.eco ? 48 : 31)) return
    let dt = min(0.065, (now - ticks) * 0.001)
    ticks = now
    if (journey) {
      tickJourney(now)
      if (journey && (!journey.paused || !journey.backdrop)) drawJourney()
      return
    }
    if (construction && now - construction.start >= construction.duration) {
      finishConstruction()
      return
    }
    if (doc.open || page) {
      if (!dirty && !construction) return
    }
    move(dt)
    blitPan()
    mesh = []
    ambient(now * 0.001)
    if (construction) assemble(now)
    draw(mesh)
    ctx.putImageData(frame, 0, 0)
    placeLabels()
  }
  function clickAt(e) {
    if (future || panorama) return
    let x = (e.clientX * W) / innerWidth,
      y = (e.clientY * H) / innerHeight
    let [a, b] = unproject(x, y)
    if (placing !== null) {
      chooseSpot(a, b)
      return
    }
    const boat = project(mooring(1.1))
    const dx = (x - boat[0]) / (scale * landScale),
      dy = (y - boat[1]) / (scale * landScale)
    if (
      (abs(dx) < 3.85 && abs(dy - 0.18 * dx) < 1.36) ||
      (abs(dx) < 1.85 && dy < 0 && dy > (shipMask() & 4 ? -4.25 : -1.85))
    ) {
      if (readyToSail()) startStory(true)
      else build()
      return
    }
    for (let i = 0; i < lots.length; i++) {
      if (missionIsland() && (i === 4 || (i > 4 && !atStation(i).length)))
        continue
      let l = lots[i],
        q = project([l.x, height(i) * 0.47, l.z])
      if (
        abs(x - q[0]) < 1.56 * scale &&
        abs(y - q[1]) < height(i) * 0.45 * scale
      ) {
        visit(i)
        return
      }
    }
    destination = null
    path(a, b)
  }
  canvas.addEventListener('pointerdown', clickAt)
  canvas.addEventListener('pointermove', (e) => {
    if (placing !== null && e.pointerType === 'mouse') {
      let [x, z] = unproject(
        (e.clientX * W) / innerWidth,
        (e.clientY * H) / innerHeight,
      )
      preview = { x, z }
    }
  })
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      control(e.deltaY > 0 ? 'out' : 'in')
    },
    { passive: false },
  )
  function stick() {
    let el = $('#stick')
    if (!el) return
    function drag(e) {
      let rect = el.getBoundingClientRect(),
        x = e.clientX - rect.left - rect.width / 2,
        y = e.clientY - rect.top - rect.height / 2
      let m = max(1, hypot(x, y) / 25)
      pointer = { x: x / m, y: y / m }
      el.firstElementChild.style.transform =
        'translate(' + x / m + 'px,' + y / m + 'px)'
    }
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId)
      drag(e)
    }
    el.onpointermove = (e) => {
      if (el.hasPointerCapture(e.pointerId)) drag(e)
    }
    el.onlostpointercapture = () => {
      pointer = null
      el.firstElementChild.style.transform = ''
    }
  }
  function key(e) {
    let k = e.key.toLowerCase()
    return (
      { arrowup: 'w', arrowright: 'd', arrowdown: 's', arrowleft: 'a' }[k] || k
    )
  }
  window.addEventListener('keydown', (e) => {
    if (portOpen || doc.open || e.altKey || e.ctrlKey || e.metaKey) return
    let k = key(e)
    if (panorama) {
      if (k === 'escape') storyAction('exit')
      if (k === 'q' || k === 'r') control(k === 'q' ? 'left' : 'right')
      return
    }
    if (k === 'escape') {
      if (future) {
        future = 0
        render()
        return
      }
      if (placing !== null) endPlace()
      else if (page) go(0)
      else {
        route = []
        destination = null
      }
      return
    }
    if (page || future) return
    if (placing !== null) {
      const delta = { w: [0, -1], a: [-1, 0], s: [0, 1], d: [1, 0] }[k]
      if (delta) {
        e.preventDefault()
        const [dx, dz] = delta
        preview = {
          x: clamp(
            preview.x + 0.4 * (ca * dx + sa * dz),
            -11 * landScale,
            11 * landScale,
          ),
          z: clamp(
            preview.z + 0.4 * (-sa * dx + ca * dz),
            -8 * landScale,
            8 * landScale,
          ),
        }
      }
      if (k === 'enter' && e.target === canvas) {
        e.preventDefault()
        chooseSpot(preview.x, preview.z)
      }
      return
    }
    if (['w', 'a', 's', 'd'].includes(k)) {
      e.preventDefault()
      keys.add(k)
    }
    if (e.repeat) return
    if (k === 'e') {
      let i = lots.findIndex((_, j) => atSite(j))
      if (i >= 0) building(i)
      else trackerDialog()
    }
    if (k === 'm') go(1)
    if (k === 'q' || k === 'r') control(k === 'q' ? 'left' : 'right')
  })
  window.addEventListener('keyup', (e) => keys.delete(key(e)))
  window.addEventListener('blur', () => {
    keys.clear()
    pointer = null
  })
  window.addEventListener('resize', () => {
    if (frame) resize()
  })
  let last = null,
    current = -1
  function sync() {
    if (!frame) {
      resize()
      requestAnimationFrame(frameLoop)
    }
    if (last !== p || current !== p.active) {
      last = p
      current = p.active
      loc = { x: 0, z: 0.84, head: yaw }
      control('home')
    }
    pointer = null
    keys.clear()
    route = []
    destination = null
    slots = [...document.querySelectorAll('[data-plot]')]
    camera()
    let next = JSON.stringify([
      landScale,
      construction?.i,
      p.built,
      p.decor,
      missionIsland() ? p.tasks.map((a) => [a.site, a.part, a.s === 2]) : null,
      lots.map((_, i) => damage(i)),
    ])
    if (next !== stamp) {
      stamp = next
      rebuild()
    }
    stick()
    placeLabels()
  }

  // #endregion

  // #region Animasi pembangunan
  // Lift construction parts into place in height order, retaining true 3D geometry.
  let viewBefore
  function buildView() {
    viewBefore = { yaw, focusX, focusZ, zoom }
    yaw = -0.46
    camera()
  }
  function endView() {
    if (viewBefore) {
      ;({ yaw, focusX, focusZ, zoom } = viewBefore)
      viewBefore = null
    }
    camera()
  }
  function assemble(now) {
    let v = clamp((now - construction.start) / construction.duration, 0, 1)
    buildProgress(v)
    const { i, top, parts } = construction,
      { x, z } = lots[i]
    const height = top * min(1, v * 1.36) + 0.1
    for (let { triangle: q, y } of parts) {
      const d = clamp((v - (0.68 * y) / top) * 6.2, 0, 1)
      if (d <= 0) continue
      if (d >= 1) {
        mesh.push(q)
        continue
      }
      const drop = 1.04 * (1 - d) ** 2
      const point = (p) => [p[0], p[1] + drop, p[2]]
      mesh.push([point(q[0]), point(q[1]), point(q[2]), q[3], q[4]])
    }
    const rise = min(1, v * 7, (1 - v) * 7)
    if (v < 0.98) {
      let h = rise * min(5, height + 1.1)
      for (let sign of [-1, 1]) {
        let a = x + 2.24 * sign
        for (let b of [-1.52, 1.53])
          cyl(a, 0.08, z + b, 0.071, 0.062, h, wood, 6)
        for (let j = 0.62; j < h; j += 1.1) box(a, j, z, 0.33, 0.11, 3.32, oak)
        beam([a, 0.1, z - 1.51], [a, h, z + 1.53], 0.053, oak, 5)
        beam([a, 0.1, z + 1.53], [a, h, z - 1.51], 0.053, oak, 5)
      }
      const u = v * PI * 15
      let a = x + 1.48 * cos(v * 10),
        b = z + 1.76,
        h1 = height + 0.16
      const point = (d) => [
        a - 0.75 * d * cos(0.5 + 0.48 * cos(u)),
        h1 + 0.2 + d * sin(0.5 + 0.48 * cos(u)),
        b,
      ]
      beam(point(0), point(1), 0.067, oak, 6)
      const [ax, ay] = point(0.97)
      box(ax, ay, b, 0.33, 0.5, 0.32, 0x536378)
      box(ax, ay - 0.25, b, 0.35, 0.066, 0.34, stone)
      for (let k = 0; k < 9; k++) {
        const r = (v * 8 + k * 0.113) % 1
        orb(
          a - 0.61 + sin(k * 7) * r * 0.64,
          h1 + 0.44 * sin(r * PI),
          b + cos(k * 9) * r * 0.54,
          0.07,
          0.075,
          0.086,
          k % 2 ? cream : 0xffc447,
          4,
        )
      }
    }
  }
  // #endregion

  // #region Pelayaran dan akhir cerita
  // Voyage scenes share the island rasterizer and its articulated crew.
  // A cached sky, sea and shoreline leave only the boat and waves to redraw.
  function backdrop(s) {
    const storm = s === 1,
      night = s === 4,
      coast = s === 2 || s === 3 || s === 5
    const horizon = round(cy - scale * 2.32)
    let sky = ctx.createLinearGradient(0, 0, 0, horizon)
    let colors = storm
      ? ['#3f4a76', '#7884a3', '#afb0bf']
      : night
        ? ['#735b9f', '#f39785', '#ffde89']
        : coast
          ? ['#77cde0', '#ffdcac', '#fff8d4']
          : ['#44acd3', '#a1edee', '#fff6d8']
    colors.forEach((col, i) => sky.addColorStop(i * 0.5, col))
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, W, H)
    if (!storm) {
      ctx.fillStyle = night ? '#fff2be' : '#fffada'
      ctx.beginPath()
      ctx.arc(W * (night ? 0.27 : 0.76), horizon * 0.58, scale * 0.87, 0, tau)
      ctx.fill()
    }
    let sea = ctx.createLinearGradient(0, horizon, 0, H)
    sea.addColorStop(0, storm ? '#758ca5' : night ? '#e99586' : '#57ccdb')
    sea.addColorStop(0.32, storm ? '#38677f' : night ? '#447d9e' : '#25b4c0')
    sea.addColorStop(1, storm ? '#152f54' : night ? '#1d3d6e' : '#196e9b')
    ctx.fillStyle = sea
    ctx.fillRect(0, horizon, W, H)
    pixels.set(new Uint32Array(ctx.getImageData(0, 0, W, H).data.buffer))
    depth.fill(-1e4)
    const span = W / scale
    for (let j = 0; j < 34; j++) {
      const a = span * (rand() - 0.5),
        b = -6.85 + rand() * 0.74
      cyl(
        a,
        -0.6,
        b,
        1.6 + rand() * 1.8,
        0.27,
        rand() * 1.58 + 0.67,
        storm ? 0x5e7086 : night ? 0xa2728a : 0x76beb9,
        6,
        0.43,
      )
    }
    for (let j = 0; j < 14; j++) {
      const a = span * (rand() - 0.5),
        h = 1.52 + rand() * 2.44
      for (let i = 0; i < 4; i++)
        orb(
          a + i * 0.62,
          h + sin(i) * 0.17,
          -8.7,
          0.68,
          0.21 + rand() * 0.31,
          0.38,
          storm ? 0x586284 : night ? 0xfdb3a4 : 0xfff8e6,
          6,
        )
    }
    if (coast) {
      const u = s === 2 ? 1 : -1
      cyl(u * 4.6, -0.35, -3, 6.6, 6.4, 0.54, 0xffdc8d, 18, 0.44)
      cyl(u * 4.8, 0.11, -3.62, 6.08, 5.9, 0.35, 0x91ce58, 18, 0.38)
      for (let j = 0; j < 21; j++) {
        let a = u * (-0.42 + rand() * 10.2),
          b = -4.63 + rand() * 1.63
        tree(a, b, 1.83 + rand() * 2.71, [0, 1, 2][j % 3])
      }
      for (let j = 0; j < 10; j++)
        orb(
          u * (0.61 + rand() * 6.7),
          0.41,
          -1.84 + rand() * 0.48,
          0.48,
          0.64,
          0.64,
          stone,
        )
      if (s === 3 || s === 5) {
        if (p.built[5]) landmark(5, -4, -2, 0)
        for (let j = 0; j < 8; j++)
          box(-1.76, 0.13, -2.76 + j * 0.24, 1.55, 0.24, 0.211, oak)
      }
    }
    if (s === 0 || night) {
      let n = night ? 36 : 7
      for (let j = 0; j < n; j++) {
        const a = night ? (j - 18) * 1.27 : -5.4 - j * 1.25,
          b = -5.21 + rand() * 0.84
        const h = 0.94 + rand() * (night ? 2.25 : 1.46),
          col = pick([0xffddaa, 0xffb990, 0x8fbcc8, 0xed9984, 0xffedbd])
        box(a, h / 2, b, 1.23, h, 1.29, col)
        cyl(a, h, b, 0.98, 0.15, 0.61, pick([0xa85246, 0x367c88, 0x835375]), 4)
        for (let k = 0.52; k < h - 0.1; k += 0.53)
          for (let sign of [-1, 1]) {
            box(a + sign * 0.27, k, b + 0.68, 0.265, 0.386, 0.07, dark)
            box(
              a + sign * 0.27,
              k,
              b + 0.75,
              0.19,
              0.278,
              0.04,
              night ? 0xffdf75 : blue,
            )
          }
      }
      if (night) {
        box(3, 2.19, -3.61, 1.49, 4.48, 1.5, cream)
        for (const y of [0.35, 2.94, 4.36])
          box(3, y, -3.55, 1.61, 0.12, 1.62, 0xa45a49)
        for (const x of [2.39, 3.61])
          box(x, 1.63, -2.83, 0.115, 2.68, 0.17, 0xe6a56c)
        for (const x of [2.8, 3.2]) {
          box(x, 2.14, -2.79, 0.26, 0.75, 0.15, 0x594466)
          box(x, 2.14, -2.69, 0.14, 0.62, 0.08, 0xffcc65)
        }
        box(3, 0.89, -2.77, 0.7, 1.11, 0.2, 0x703f38)
        for (const x0 of [-8.5, 4.1]) {
          const line = (a) => [x0 + a * 5, 2.3 - 0.63 * sin(a * PI), -2.57]
          for (let i = 0; i < 13; i++) {
            const knot = line(i / 13)
            beam(knot, line((i + 1) / 13), 0.019, 0x693f4a, 4)
            orb(
              knot[0],
              knot[1] - 0.09,
              knot[2],
              0.064,
              0.095,
              0.064,
              [0xffbf51, 0xffec92, 0xff9879][i % 3],
              6,
            )
          }
          for (const x of [x0, x0 + 5])
            beam([x, 0.27, -2.57], [x, 2.46, -2.57], 0.045, wood, 5)
        }
        for (const j of [-5, -4, 4, 5, 6])
          villager(
            j * 0.98,
            -2.76,
            (j + 9) % 8,
            j > 0 ? -0.46 : 0.46,
            false,
            0,
            0.59,
            0.38,
          )
        cyl(3, 4.4, -3.6, 1.32, 0.08, 1.34, 0x427788, 4)
        beam([3, 3.64, -2.84], [3, 3.64, -2.72], 0.52, dark, 12)
        beam([3, 3.64, -2.72], [3, 3.64, -2.7], 0.41, 0xffe796, 12)
        box(3, 3.77, -2.61, 0.06, 0.25, 0.08, wood)
        box(3.11, 3.64, -2.61, 0.21, 0.06, 0.07, wood)
        box(0, 0.16, -3.25, span + 4, 0.38, 0.67, wood)
        for (let j = -7; j <= 7; j++) {
          box(j * 1.85, 0.29, -2.95, 0.15, 0.76, 0.14, dark)
          orb(j * 1.85, 0.76, -2.95, 0.13, 0.16, 0.14, 0xffd64c)
          for (let k = 0; k < 6; k++)
            disc(
              j * 1.85 + rand() * 0.3,
              0.019,
              -2.46 + k * 0.41,
              0.23 + rand() * 0.31,
              0.073,
              0xffbd77,
              6,
            )
        }
      }
    }
    draw(mesh)
    base.set(pixels)
    baseDepth.set(depth)
    journey.backdrop = true
  }
  function drawJourney() {
    const city = journey.shot === 6,
      s = city ? 4 : journey.shot,
      t = journey.still ? 4 : (city ? 18.95 : 0) + journey.localTime
    const old = {
      pitch,
      cp,
      ca,
      sa,
      scale,
      cx,
      cy,
      focusX,
      focusZ,
      renderFocusX,
      renderFocusZ,
      depthBias,
      bounds,
      seed,
    }
    pitch = 0.318
    cp = sqrt(1 - pitch * pitch)
    ca = 1
    sa = 0
    focusX = focusZ = renderFocusX = renderFocusZ = depthBias = 0
    scale = min(W / (s === 5 ? 10.4 : 12.9), H / 13.75)
    cx = W * 0.5
    cy = H * (W < H ? 0.495 : 0.54)
    bounds = []
    seed = 5051
    mesh = []
    if (!journey.backdrop) backdrop(s)
    depth.set(baseDepth)
    pixels.set(base)
    mesh = []
    let span = W / scale,
      storm = s === 1
    seed = 6912
    for (let j = 0; j < 215; j++) {
      seed = 6912 + 132721 * j
      const a = rand() * span,
        b = rand() * 22 - 6.5,
        r = rand() * 0.6 + 0.05
      const x = ((a + t * (storm ? 1.51 : 0.32)) % span) - span * 0.5
      const wave = storm
        ? 0.23 * sin(x + 3.41 * t + b)
        : 0.03 * sin(x * 3 + t * 2.31 + b * 4)
      if (abs(x) < 5.4 && b > -1.46 && b < 3.5) continue
      disc(
        x,
        0.041 + wave,
        b,
        r,
        0.078 + rand() * 0.11,
        s === 4
          ? pick([0xffcd7e, 0xf49874, 0x7ea5c6])
          : storm
            ? 0x94baca
            : pick([0x9ce4db, 0x67d6d6, 0xd6fded]),
        6,
      )
    }
    if (s !== 1)
      for (let j = 0; j < 5; j++) {
        let x = ((j * 6.8 + t * 0.75) % (span + 4)) - span * 0.5 - 2,
          y = 2.4 + sin(j * 2 + t * 0.61) * 0.54
        for (let sign of [-1, 1])
          beam(
            [x, y, -4],
            [x + 0.37 * sign, y + 0.192 * sin(5 * t + j), -4],
            0.044,
            white,
            4,
            0.019,
          )
      }
    if (
      s === 4 ||
      (s === 1 && t > 4.7) ||
      (s === 2 && journey.found?.part === 2)
    ) {
      for (let j = 0; j < (s === 4 ? 15 : 1); j++) {
        const x =
          s === 4
            ? ((j * 2.76 + sin(t * 0.5 + j) * 0.16) % span) - span * 0.5
            : s === 1
              ? 2.5 + (t - 4.7) * 0.69
              : 4.8
        const y = 0.12 + 0.04 * sin(t * 2.35 + j),
          z = s === 4 ? 3.6 + ((j * 17) % 8) : s === 1 ? 2.2 : -1.4
        box(x, y, z, 0.48, 0.087, 0.4, oak)
        cyl(x, y + 0.03, z, 0.18, 0.12, 0.38, 0xffd557, 6)
        orb(x, y + 0.48, z, 0.105, 0.16, 0.105, 0xfff1a2, 6)
        for (let j = 0; j < 4; j++)
          disc(
            x,
            y - 0.1,
            z + 0.4 + j * 0.21,
            0.21 - j * 0.02,
            0.062,
            0xffbd69,
            7,
          )
      }
    }
    ship(t, s, mesh)
    draw(mesh)
    ctx.putImageData(frame, 0, 0)
    if (storm) {
      if (!journey.still) {
        const glow = max(0, 1 - abs(t - 2.6) * 2.9)
        if (glow > 0) {
          ctx.fillStyle = 'rgba(218,233,255,' + glow * 0.24 + ')'
          ctx.fillRect(0, 0, W, H)
          ctx.strokeStyle = 'rgba(233,248,255,' + glow + ')'
          ctx.lineWidth = 3
          ctx.beginPath()
          ctx.moveTo(W * 0.22, 0)
          ctx.lineTo(W * 0.17, H * 0.18)
          ctx.lineTo(W * 0.204, H * 0.16)
          ctx.lineTo(W * 0.15, H * 0.34)
          ctx.stroke()
        }
      }
      ctx.strokeStyle = '#d7f6ff80'
      ctx.lineWidth = 1.4
      ctx.beginPath()
      for (let i = 0; i < 176; i++) {
        let a = W * ((rand() + 1 - ((t * 0.26) % 1)) % 1),
          b = H * ((rand() + t * 0.95) % 1)
        ctx.moveTo(a, b)
        ctx.lineTo(a - 7, b + 21)
      }
      ctx.stroke()
    }
    if (s === 4 && t > 4.8) {
      ctx.save()
      for (let i = 0; i < 7; i++) {
        const k = t - 6.6 - i * 1.35
        if (k < 0 || k >= 1.84) continue
        const x = W * (0.12 + ((i * 37) % 75) / 100),
          y = H * (0.12 + (i % 3) * 0.05)
        ctx.fillStyle = ['#ffeab1', '#b2ffef', '#fff9d7'][i % 3]
        ctx.globalAlpha = 1 - k / 1.84
        for (let j = 0; j < 19; j++) {
          const theta = (j * tau) / 19,
            r = sqrt(k) * scale * (j % 2 ? 1.08 : 1.62)
          ctx.beginPath()
          ctx.arc(
            x + r * cos(theta),
            y + r * sin(theta) + k * k * scale * 0.21,
            max(1.25, scale * 0.036),
            0,
            tau,
          )
          ctx.fill()
        }
      }
      ctx.restore()
    }
    ;({
      pitch,
      cp,
      ca,
      sa,
      scale,
      cx,
      cy,
      focusX,
      focusZ,
      renderFocusX,
      renderFocusZ,
      depthBias,
      bounds,
      seed,
    } = old)
    dirty = true
  }
  // #endregion

  return {
    sync,
    control,
    visit,
    atSite,
    burst,
    buildView,
    endView,
    resize,
    followNow: () => followTarget(false),
    cameraState: () => ({
      focusX,
      focusZ,
      targetFocusX,
      targetFocusZ,
      bakedX,
      bakedZ,
      panPadX,
      panPadY,
    }),
    travelling: () => !!destination,
    location: () => loc,
  }
})()
