// Generated from components/ui/hud.jsx by npm run build.
let future = 0, placing = null, preview = null, collapsed = false;
const art = (i, size = 34) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
  "i",
  {
    className: "art",
    style: {
      width: size + "px",
      backgroundPosition: i % 4 * 100 / 3 + "% " + Math.floor(i / 4) * 100 / 3 + "%"
    }
  }
));
function render() {
  p = panorama || db.projects[db.idx];
  me = p.members[p.active];
  migrate();
  total = p.tasks.length;
  done = p.tasks.filter((a) => a.s === 2).length;
  percent = total ? Math.floor(100 * done / total) : 0;
  level = 1 + Math.floor(percent / 20);
  document.documentElement.lang = t("id", "en");
  $("#land").setAttribute(
    "aria-label",
    t(
      "Pulau 3D. Gerak dengan panah, interaksi dengan E.",
      "3D island. Move with arrows and interact with E."
    )
  );
  document.title = "Bloomora • " + p.isle;
  document.body.className = page ? "overlay" : "";
  BloomoraUI.show("island", page ? null : /* @__PURE__ */ BloomoraUI.h(IslandHUD, null));
  main.hidden = !page;
  BloomoraUI.show("workspace", page ? /* @__PURE__ */ BloomoraUI.h(Workspace, { page }) : null);
  World.sync();
  syncDemoGuide();
}
function Workspace({ page: page2 }) {
  const Panel = [null, TaskBoard, CrewRoster, CrewActivity][page2];
  return /* @__PURE__ */ BloomoraUI.h("div", { className: "sheet" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "pageHeading" }, /* @__PURE__ */ BloomoraUI.h("div", null, projectButton(), /* @__PURE__ */ BloomoraUI.h("h1", { tabIndex: "-1" }, tabs()[page2])), /* @__PURE__ */ BloomoraUI.h("div", { className: "row" }, page2 === 1 ? leader() ? btn(
    "task:new",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Plus", 17), t("Bagi tugas", "Assign work")),
    "green"
  ) : btn(
    "profile",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Crown", 17), t("Ganti peran", "Switch role")),
    "soft"
  ) : page2 === 2 && leader() ? btn(
    "member:new",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("UserPlus"), t("Undang teman", "Invite friends")),
    "green"
  ) : btn(
    "profile",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, ava(me, 34), esc(me.name)),
    "soft"
  ), icon("nav:0", "X", t("Kembali ke pulau", "Back to island")))), /* @__PURE__ */ BloomoraUI.h(Panel, null));
}
const mainMission = () => p.tasks.filter((a) => a.m === p.active && ![2, 3].includes(a.s)).sort((a, b) => byDeadline(a, b))[0];
function IslandHUD() {
  if (panorama)
    return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "hud panorama" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "panel placing" }, I("Map", 20), " ", /* @__PURE__ */ BloomoraUI.h("b", null, t("Peralatan pelayaran", "Sailing equipment")), btn("story:exit", t("Kembali", "Return"), "green")), /* @__PURE__ */ BloomoraUI.h("div", { className: "camera panel" }, icon("camera:left", "RotateCcw", t("Putar kiri", "Rotate left")), icon("camera:out", "Minus", "Zoom out"), icon("camera:home", "LocateFixed", t("Pusatkan", "Center")), icon("camera:in", "Plus", "Zoom in"), icon("camera:right", "RotateCw", t("Putar kanan", "Rotate right")))));
  let a = mainMission(), n = myReviews().length, lv = 1 + Math.floor(me.xp / 100);
  const t1 = t("Pulau ", "") + p.isle + t("", " Island");
  const actions = missionIsland() ? [
    ["nav:1", 4, t("Tugas", "Tasks")],
    ["build", 5, t("Galangan", "Shipyard")],
    ["shop", 6, t("Dekor", "Decor")],
    ["nav:2", 10, t("Tim", "Team")],
    ["review", 9, t("Laporan", "Reports")],
    ["meetGo", 11, t("Suara", "Voice")]
  ] : [
    ["nav:1", 4, t("Misi", "Quests")],
    ["build", 5, t("Galangan", "Shipyard")],
    ["shop", 6, t("Dekor", "Decor")],
    ["nav:2", 10, t("Tim", "Team")],
    ["review", 9, t("Laporan", "Reports")],
    ["play", 11, t("Main", "Play")]
  ];
  let tracker = leader() && !(missionIsland() && a) ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, btn(
    "review",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("b", null, n, t(" laporan masuk", " incoming reports"), " ", I("ChevronRight", 15))),
    "trackTask"
  ), btn(
    "task:new",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Plus", 17), t("Bagi tugas", "Assign work")),
    "green wide"
  )) : a ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, btn(
    "task:" + a.id,
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("b", null, esc(a.title)), /* @__PURE__ */ BloomoraUI.h("small", null, I("MapPin", 15), " ", nameOf(a.site), " ·", " ", /* @__PURE__ */ BloomoraUI.h("span", { className: late(a) ? "red" : "" }, late(a) ? t("Terlambat", "Late") : dueLabel(a)))),
    "trackTask"
  ), btn(
    here(a.site) ? "task:" + a.id : "visit:" + a.site + ":" + a.id,
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Navigation", 17), here(a.site) ? t("Buka misi", "Open quest") : t("Ke lokasi", "Go to quest")),
    "green wide"
  )) : btn(
    "mine",
    p.tasks.some((a2) => a2.m === p.active && a2.s === 3) ? t("Menunggu penilaian", "Waiting for review") : t("Tidak ada misi aktif", "No active quests"),
    "trackTask"
  );
  if (leader() && !pending().length && p.voyage === 6 && !p.homecoming) {
    tracker = /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, btn(
      "build",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("b", null, cargo(), "/3 ", t("bagian siap", "parts ready")), progress(cargo() / 3 * 100)),
      "trackTask"
    ), btn(
      "build",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(18), t("Lihat tugas", "View duties")),
      "green wide"
    ));
  }
  if (missionIsland() && leader() && !a) {
    tracker = /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, btn(
      "nav:1",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("b", null, done, "/", total, " ", t("tugas selesai", "tasks done")), progress(percent)),
      "trackTask"
    ), btn(
      n ? "review" : "task:new",
      n ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("FileText", 16), n, t(" perlu ditinjau", " to review")) : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Plus", 17), t("Bagi tugas", "Assign work")),
      "green wide"
    ));
  }
  if (missionIsland() && n && (!leader() || a))
    tracker = /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, a ? btn("task:" + a.id, /* @__PURE__ */ BloomoraUI.h("b", null, esc(a.title)), "trackTask") : null, btn(
      "review",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("FileText", 16), n, t(" perlu ditinjau", " to review")),
      "green wide"
    ));
  const docked = readyToSail() && !p.homecoming;
  if (missionIsland() && p.homecoming)
    tracker = btn(
      "story:menu",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("BookOpen", 18), t("Jurnal pelayaran", "Ship’s log")),
      "green wide"
    );
  if (docked)
    tracker = btn(
      "story:outro",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I(shipReady() ? "Navigation" : "Hammer", 18), boatLabel()),
      "green wide"
    );
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "hud" }, /* @__PURE__ */ BloomoraUI.h(
    "div",
    {
      className: "markers " + (lots.length > 5 ? "expanded" : "") + " " + (lots.length > 10 ? "dense" : "")
    },
    viewList(
      lots.map((l, i) => {
        if (missionIsland()) return mapPin(i);
        let mine = a?.site === i, bad = damage(i);
        return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
          "button",
          {
            title: nameOf(i),
            className: "mark " + (i >= 5 ? "outer" : "") + " " + (mine ? "target" : "") + " " + (bad ? "broken" : ""),
            "data-do": "visit:" + i,
            "data-plot": i,
            "aria-label": nameOf(i)
          },
          mine ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("i", null, "!")) : bad ? I("TriangleAlert", 14) : !p.built[i] ? I(
            l.icon || ["Flame", "TreePine", "Gem", "Flower", "Waves"][i],
            15
          ) : I(
            l.icon || ["Landmark", "Wind", "Hammer", "Sprout", "Store"][i],
            15
          ),
          /* @__PURE__ */ BloomoraUI.h("span", null, nameOf(i))
        ));
      })
    ),
    /* @__PURE__ */ BloomoraUI.h("div", { "data-plot": "-1", className: "pointer" })
  ), future ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "panel placing" }, /* @__PURE__ */ BloomoraUI.h("b", null, t("Simulasi", "Preview"), " +", future, " ", t("hari", "days")), " ", btn("exitFuture", t("Kembali", "Return"), "green"))) : placing !== null ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "panel placing" }, /* @__PURE__ */ BloomoraUI.h("b", null, tr(goodies[placing].slice(4))), " ·", " ", t(
    "Ketuk lahan atau gunakan panah + Enter",
    "Tap land or use arrows + Enter"
  ), " ", icon("cancelPlace", "X", t("Batal", "Cancel")))) : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, btn(
    "profile",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, ava(me, 58), /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("div", { className: "row" }, /* @__PURE__ */ BloomoraUI.h("strong", null, esc(me.name)), I("ChevronDown", 15)), /* @__PURE__ */ BloomoraUI.h("small", null, role(p.active), " · Lv. ", lv), progress(me.xp % 100))),
    "panel user"
  ), btn(
    "projects",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("strong", null, esc(t1), " ", I("ChevronDown", 18)), /* @__PURE__ */ BloomoraUI.h("small", null, /* @__PURE__ */ BloomoraUI.h("span", null, esc(p.name)), " ·", " ", missionIsland() ? t("Kapal ", "Ship ") + cargo() + "/" + sections() : percent + "%")),
    "panel title"
  ), /* @__PURE__ */ BloomoraUI.h("div", { className: "bank" }, missionIsland() ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, btn(
    "nav:1",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("ListChecks", 18), done, "/", total),
    "panel stock",
    t("Tugas selesai", "Completed tasks")
  ), btn(
    "shop",
    amt(0, me.gold),
    "panel stock",
    t("Koin pribadi", "Personal coins")
  ), btn(
    "alerts",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Bell", 19), /* @__PURE__ */ BloomoraUI.h(AlertCount, null)),
    "panel stock clockMenu",
    t("Pengingat", "Reminders")
  )) : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, btn(
    "build",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, amt(1, p.wood), /* @__PURE__ */ BloomoraUI.h("u", null), amt(2, p.rock)),
    "panel stock",
    t("Bahan tim", "Team materials")
  ), btn(
    "shop",
    amt(0, me.gold),
    "panel stock",
    t("Koin pribadi", "Personal coins")
  )), icon(
    "settings",
    "Settings",
    t("Pengaturan", "Settings"),
    "panel cog"
  )), councilHUD(), /* @__PURE__ */ BloomoraUI.h("div", { className: "panel tracker " + (collapsed ? "mini" : "") }, btn(
    "collapse",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I(docked ? "Wind" : leader() ? "Crown" : "Flag", 17), docked ? t("Waktunya pulang", "Time to go home") : leader() ? t("Ketua Tim", "Team Lead") : a?.s === 4 ? t("Perlu revisi", "Needs revision") : t("Misi Aktif", "Active Quest"), I(collapsed ? "Plus" : "Minus", 17)),
    "fold"
  ), collapsed ? "" : tracker), /* @__PURE__ */ BloomoraUI.h("div", { className: "dock panel" }, viewList(
    actions.map(
      ([act, i, label]) => btn(
        act,
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, act === "meetGo" ? I("Radio", 32) : art(i, 42), /* @__PURE__ */ BloomoraUI.h("span", null, label), act === "review" && n ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("i", null, n)) : ""),
        "slot"
      )
    )
  )), /* @__PURE__ */ BloomoraUI.h("div", { className: "toolsLeft" }, icon("guide", "CircleHelp", t("Panduan", "Guide"), "panel cog"), icon(
    "audio",
    db.mute ? "VolumeX" : "Volume2",
    db.mute ? t("Nyalakan audio game", "Unmute game audio") : t("Matikan audio game", "Mute game audio"),
    "panel cog"
  ), btn(
    "language",
    t("ID", "EN"),
    "panel cog",
    t("Switch to English", "Ganti ke Indonesia")
  ))), /* @__PURE__ */ BloomoraUI.h("div", { id: "stick" }, /* @__PURE__ */ BloomoraUI.h("i", null)), /* @__PURE__ */ BloomoraUI.h("div", { className: "camera panel" }, viewList(
    [
      ["left", "RotateCcw", t("Putar kiri", "Rotate left")],
      ["out", "Minus", "Zoom out"],
      ["home", "LocateFixed", t("Pusatkan", "Center")],
      ["in", "Plus", "Zoom in"],
      ["right", "RotateCw", t("Putar kanan", "Rotate right")]
    ].map(([k, i, title]) => icon("camera:" + k, i, title))
  ))));
}
