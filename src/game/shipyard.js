// Generated from components/game/shipyard.jsx by npm run build.
const parts = [
  ["Lambung", "Hull"],
  ["Kemudi", "Helm"],
  ["Layar", "Sail"]
];
const shipMask = () => p.homecoming ? 7 : ((p.ship || 0) | intactMask()) & 7;
const shipCount = () => neededParts().filter((i) => shipMask() & 1 << i).length;
const shipReady = () => readyToSail() && shipMask() === 7;
const boatLabel = () => p.homecoming ? t("Putar ulang kepulangan", "Replay homecoming") : shipReady() ? t("Berlayar pulang", "Sail home") : t("Rakit kapal", "Rebuild boat") + " · " + shipCount() + "/" + sections();
function fitPiece(i) {
  if (!readyToSail() || !Number.isInteger(i) || !parts[i] || shipMask() & 1 << i)
    return false;
  p.ship = (p.ship || 0) | 1 << i;
  log(["memasang bagian kapal", "fitted a ship part"], parts[i]);
  return true;
}
function arriveHome() {
  if (!shipReady() || p.homecoming) return false;
  p.homecoming = Date.now();
  log(["tiba kembali di kota", "arrived back in the city"], p.name);
  return true;
}
function completeTrip() {
  if (readyToSail() && !p.homecoming && !panorama && !journey) startStory(true);
}
function partProgress(i) {
  if (!(shipMask() & 1 << i)) return 0;
  const start = journey.installed[i];
  if (start == null || journey.still) return 1;
  const a = Math.max(0, Math.min(1, (journey.localTime - start) / 1.12));
  return a * a * (3 - 2 * a);
}
const recovery = [
  {
    site: 1,
    title: ["Pilih papan lambung", "Select hull boards"],
    note: [
      "Cari kayu pinus kering dan ukur papan untuk menutup lubang di lambung.",
      "Find dry pine and measure boards to patch the hull."
    ],
    proof: [
      "Tiga papan kering sudah kuurutkan dari yang terpendek. Semuanya pas untuk menutup kebocoran lambung.",
      "I sorted three dry planks by length. All fit the damaged hull."
    ]
  },
  {
    site: 2,
    title: ["Selaraskan kemudi", "Align the helm"],
    note: [
      "Temukan roda kemudi di sela batu dan sejajarkan penunjuknya dengan utara.",
      "Recover the wheel caught in the rocks and point its marker north."
    ],
    proof: [
      "Roda kemudi sudah sejajar dengan utara. Porosnya dapat diputar ke kedua arah.",
      "The helm is aligned to north and the shaft turns both ways."
    ]
  },
  {
    site: 3,
    title: ["Jahit layar yang robek", "Mend the torn sail"],
    note: [
      "Ikuti jejak kain merah di padang bunga. Jahit kedua sisi sobekan agar layar bisa menahan angin.",
      "Follow the red cloth into the meadow. Stitch both edges of the tear so the sail can catch the wind."
    ],
    proof: [
      "Lima titik sobekan sudah dijahit rapat. Layar siap dipasang pada tiang.",
      "I stitched all five points of the tear. The sail is ready for the mast."
    ]
  }
];
function createVoyage(name, members) {
  const v = project(name, "Sora", members);
  v.lead = 0;
  v.voyage = 8;
  v.unbriefed = true;
  return v;
}
function briefing() {
  if (missionIsland()) return leader() ? customOrder("new") : openLedger();
  if (!leader()) return build();
  const jobs = p.tasks.filter((a) => a.core && a.s === 0);
  if (!jobs.length) return build();
  modal(
    t("Bagi tugas kru", "Crew assignments"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "noteStory" }, I("Compass", 26), " ", /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("b", null, t("Pulau ", "") + esc(p.isle) + t(" · Pagi pertama", " Island · First morning")), /* @__PURE__ */ BloomoraUI.h("p", null, t(
      "Kita perlu memperbaiki lambung, kemudi, dan layar supaya bisa pulang.",
      "We need to fix the hull, wheel and sail to get home."
    )))), form(
      "brief",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, viewList(
        jobs.map((a) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "assignPart" }, /* @__PURE__ */ BloomoraUI.h("div", null, partPic(a.part), /* @__PURE__ */ BloomoraUI.h("b", null, esc(a.title))), /* @__PURE__ */ BloomoraUI.h(
          "select",
          {
            defaultValue: a.m,
            name: "job" + a.part,
            "aria-label": esc(a.title)
          },
          viewList(
            p.members.map(
              (m, j) => j === p.lead ? "" : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("option", { value: j }, esc(m.name)))
            )
          )
        ))))
      ), /* @__PURE__ */ BloomoraUI.h("small", null, t(
        "Ketua meninjau laporan. Pilih anggota untuk setiap tugas, lalu mainkan perannya.",
        "The lead reviews reports. Assign each task, then play as a crew member."
      ))),
      t("Tetapkan tugas", "Assign duties")
    ))
  );
}
function briefCrew(v) {
  if (!leader()) return;
  for (const a of p.tasks.filter((a2) => a2.core && a2.s === 0)) {
    const m = +v["job" + a.part];
    if (!p.members[m] || m === p.lead) return;
    a.m = m;
    log(
      ["menugaskan " + p.members[m].name, "assigned " + p.members[m].name],
      a.title
    );
  }
  p.unbriefed = false;
  save();
  render();
  build();
}
function partPic(i) {
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("span", { className: "partPic piece" + i, "aria-hidden": "true" }, /* @__PURE__ */ BloomoraUI.h(
    "svg",
    {
      viewBox: "0 0 48 48",
      width: "41",
      height: "41",
      stroke: "#73411f",
      strokeWidth: "1.8",
      strokeLinejoin: "round",
      fill: "#efaf59"
    },
    [
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("g", { transform: "rotate(-20 24 24)" }, /* @__PURE__ */ BloomoraUI.h("rect", { x: "5", y: "13", width: "38", height: "11", rx: "2" }), /* @__PURE__ */ BloomoraUI.h(
        "rect",
        {
          x: "5",
          y: "24",
          width: "38",
          height: "11",
          rx: "2",
          fill: "#d98a46"
        }
      ), /* @__PURE__ */ BloomoraUI.h("path", { d: "M9 18h2m26 0h2M9 30h2m26 0h2" }), /* @__PURE__ */ BloomoraUI.h("path", { stroke: "#c57532", d: "M14 17h12m2 3h5" }))),
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("circle", { cx: "24", cy: "24", r: "15", strokeWidth: "4", fill: "none" }), viewList(
        Array.from(
          {
            length: 8
          },
          (_, j) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
            "path",
            {
              transform: "rotate(" + j * 45 + " 24 24)",
              d: "M24 24V4",
              strokeWidth: "3.7",
              strokeLinecap: "round"
            }
          ))
        )
      ), /* @__PURE__ */ BloomoraUI.h("circle", { cx: "24", cy: "24", r: "6", fill: "#ffc657" }), /* @__PURE__ */ BloomoraUI.h("circle", { cx: "24", cy: "24", r: "2", fill: "#157275" })),
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("path", { d: "M12 40V4h1v36" }), /* @__PURE__ */ BloomoraUI.h("path", { d: "M15 8Q36 17 40 35H15Z", fill: "#fffae1" }), /* @__PURE__ */ BloomoraUI.h("path", { d: "M16 25h19l2 5H16Z", fill: "#e56541", stroke: "none" }), /* @__PURE__ */ BloomoraUI.h("path", { d: "M12 5H2l10 6", fill: "#d94c34" }), /* @__PURE__ */ BloomoraUI.h("path", { d: "M6 40h36" }))
    ][i]
  )));
}
const earned = (i) => missionIsland() ? required(i) > 0 && ordersFor(i).length >= required(i) && ordersFor(i).every((a) => a.s === 2) : p.tasks.some((a) => a.core && a.part === i && a.s === 2);
const cargo = () => parts.filter((_, i) => earned(i)).length;
function build() {
  if (missionIsland()) return missionDock();
  const jobs = p.tasks.filter((a) => a.core).sort((a, b) => a.part - b.part);
  const extras = p.tasks.filter((a) => !a.core && a.s !== 2);
  modal(
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(24), t("Galangan kapal", "Shipyard")),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "dockSketch" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, /* @__PURE__ */ BloomoraUI.h("b", null, t("Komponen siap", "Parts ready")), /* @__PURE__ */ BloomoraUI.h("b", null, cargo(), "/3")), progress(cargo() * 100 / 3), /* @__PURE__ */ BloomoraUI.h("small", null, readyToSail() ? t(
      "Semua misi disetujui. Kapal menunggumu di pantai.",
      "All quests approved. Your boat awaits on the beach."
    ) : t(
      "Pilih tugas untuk memainkannya sebagai anggota. Ketua memeriksa hasilnya.",
      "Choose a job to play as its assignee. The lead checks the work."
    ))), viewList(
      jobs.map(
        (a) => btn(
          "task:" + a.id,
          /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, partPic(a.part), /* @__PURE__ */ BloomoraUI.h("div", { className: "fill" }, /* @__PURE__ */ BloomoraUI.h("b", null, esc(a.title)), /* @__PURE__ */ BloomoraUI.h("small", null, esc(p.members[a.m].name), " · ", nameOf(a.site))), a.s === 2 ? I("CircleCheck", 22) : stateTag(a)),
          "pick"
        )
      )
    ), extras.length ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Tugas tambahan", "Additional duties")), viewList(
      extras.map(
        (a) => btn(
          "task:" + a.id,
          /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Flag", 16), /* @__PURE__ */ BloomoraUI.h("div", { className: "fill" }, esc(a.title), /* @__PURE__ */ BloomoraUI.h("small", null, esc(p.members[a.m].name))), stateTag(a)),
          "pick"
        )
      )
    )) : "", readyToSail() ? btn(
      "story:outro",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(21), boatLabel()),
      "green wide"
    ) : leader() && jobs.some((a) => a.s === 0) ? btn(
      "brief",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Users", 18), t("Bagi tugas kru", "Crew assignments")),
      "soft wide"
    ) : "", btn(
      "gear",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Hammer", 18), t("Peralatan pelayaran", "Sailing equipment")),
      "soft wide"
    ), btn(
      "nav:1",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("ListChecks", 17), t("Papan misi", "Quest board")),
      "more"
    ))
  );
}
function expedition() {
  const post = p.homecoming;
  modal(
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("BookOpen", 22), t("Jurnal pelayaran", "Ship’s log")),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "noteStory" }, sailIcon(30), /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("b", null, esc(p.name), " · ", esc(p.isle)), /* @__PURE__ */ BloomoraUI.h("p", null, post ? t(
      "Kita semua sudah sampai di kota. Masih sempat ikut pesta lentera!",
      "We’re all back in town, just in time for the lantern festival!"
    ) : t(
      "Kapal kita rusak saat badai. Kita harus memperbaikinya supaya bisa pulang sebelum pesta selesai.",
      "The storm damaged our boat. Let’s fix it so we can get back before the festival ends."
    )))), btn(
      "story:intro",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Play", 18), t("Putar kisah awal", "Replay departure")),
      "pick"
    ), viewList(
      p.tasks.filter((a) => a.core && a.s === 2).sort((a, b) => historyOf(a).reviewed - historyOf(b).reviewed).map(
        (a) => btn(
          "logScene:" + a.id,
          /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, partPic(a.part), /* @__PURE__ */ BloomoraUI.h("div", { className: "fill" }, esc(a.title), /* @__PURE__ */ BloomoraUI.h("small", null, esc(p.members[a.m].name))), I("Play", 17)),
          "pick"
        )
      )
    ), btn(
      readyToSail() ? "story:outro" : "build",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(20), readyToSail() ? boatLabel() : t("Buka galangan", "Open shipyard") + " · " + cargo() + "/" + sections()),
      "green wide"
    ), /* @__PURE__ */ BloomoraUI.h("div", { className: "expBanner" }, /* @__PURE__ */ BloomoraUI.h("b", null, sizeLabel()), progress(p.reach * 2.5), /* @__PURE__ */ BloomoraUI.h("small", null, esc(milestone()))), /* @__PURE__ */ BloomoraUI.h("small", null, t(
      "Setiap misi membuka jalur baru. Anggota tambahan menyumbang dua poin jelajah.",
      "Each quest adds a point of exploration. Additional crew members contribute two."
    )), missionIsland() ? btn("nav:1", t("Daftar tugas", "Task list"), "more") : btn(
      "gear",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Hammer", 17), t("Peralatan pelayaran", "Sailing equipment")),
      "more"
    ))
  );
}
const missionIsland = () => [7, 8].includes(p?.voyage);
function damagePlan(n) {
  const counts = [0, 0, 0];
  for (let j = 0; j < n; j++) counts[[0, 2, 1][j % 3]]++;
  return counts;
}
const plan = () => p?.voyage === 8 ? damagePlan(p.members.length - 1) : [1, 1, 1];
const required = (i) => plan()[i];
const neededParts = () => [0, 1, 2].filter((i) => required(i) > 0);
const sections = () => neededParts().length;
const intactMask = () => [0, 1, 2].reduce((mask, i) => required(i) ? mask : mask | 1 << i, 0);
const materialTarget = (i) => Math.max(required(i), ordersFor(i).length);
const shortage = (i) => Math.max(0, required(i) - ordersFor(i).length);
const issueSummary = () => neededParts().map((i) => component(i) + (required(i) > 1 ? " × " + required(i) : "")).join(" · ");
function stormReport() {
  if (!required(2))
    return t(
      "Aman. Cuma bagian bawah kapal yang bocor.",
      "We’re okay. We just need to fix a leak in the hull."
    );
  if (!required(1))
    return t(
      "Aman. Kapalnya bocor dan layarnya sobek.",
      "We’re okay. The boat is leaking and the sail is torn."
    );
  return t(
    "Aman, tapi kapalnya bocor, layarnya sobek, dan kemudinya rusak.",
    "We’re okay, but the boat leaks, the sail is torn and the wheel is broken."
  );
}
const material = (i) => tr(
  [
    ["Papan kayu", "Timber"],
    ["Poros besi", "Iron shaft"],
    ["Kain kanvas", "Canvas"]
  ][i]
);
const component = (i) => tr(parts[i]);
const rewardText = (i) => material(i) + " → " + component(i);
function missionDock() {
  modal(
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(), t("Galangan kapal", "Shipyard")),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "dockSketch" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, /* @__PURE__ */ BloomoraUI.h("b", null, t("Bagian siap", "Ready parts")), /* @__PURE__ */ BloomoraUI.h("b", null, cargo(), "/", sections())), progress(cargo() * 100 / sections()), /* @__PURE__ */ BloomoraUI.h("small", null, issueSummary() + ". " + t(
      "Satu persetujuan memberi satu bahan. Rakit bagian yang rusak setelah semua bahan dan tugas selesai.",
      "One approval earns one material. Fit damaged parts once all materials and jobs are complete."
    ))), viewList(
      neededParts().map((i) => {
        const jobs = ordersFor(i), ok = jobs.filter((a) => a.s === 2).length;
        return btn(
          shortage(i) && leader() ? "assignPart:" + i : "partList:" + i,
          /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, partPic(i), /* @__PURE__ */ BloomoraUI.h("div", { className: "fill" }, /* @__PURE__ */ BloomoraUI.h("b", null, rewardText(i)), /* @__PURE__ */ BloomoraUI.h("small", null, jobs.length ? ok + "/" + materialTarget(i) + t(" bahan terkumpul", " materials collected") + (shortage(i) ? " · " + t("Bagi tugas", "Assign work") : "") : leader() ? t("Bagi tugas", "Assign work") : t("Menunggu tugas", "Unassigned"))), I(earned(i) ? "CircleCheck" : "ChevronRight", 18)),
          "pick"
        );
      })
    ), readyToSail() ? btn(
      "story:outro",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(19), boatLabel()),
      "green wide"
    ) : btn(
      "nav:1",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("ListChecks"), t("Daftar tugas", "Task list")),
      "green wide"
    ), leader() ? btn(
      "task:new",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Plus", 16), t("Bagi tugas", "Assign work")),
      "more"
    ) : "")
  );
}
function partJobs(i) {
  modal(
    component(i),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "partInfo" }, partPic(i), rewardText(i)), viewList(
      ordersFor(i).sort(urgencyOrder).map((a) => quest(a))
    ) || empty(), leader() ? btn(
      "assignPart:" + i,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Plus", 17), t("Bagi tugas", "Assign work")),
      "green wide"
    ) : "", btn("build", t("Kembali ke galangan", "Back to shipyard"), "more"))
  );
}
