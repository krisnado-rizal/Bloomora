// Generated from components/crew/harbor.jsx by npm run build.
let portOpen = false;
const sailIcon = (size = 24) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
  "svg",
  {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    "aria-hidden": "true",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  },
  /* @__PURE__ */ BloomoraUI.h("path", { d: "M15 21V3l12 16H15M11 9l-8 10h8zM3 22h26l-5 6H9z" }),
  /* @__PURE__ */ BloomoraUI.h("path", { d: "M1 30q4-2 8 0t8 0t8 0t6 0" })
));
function portAction(k, b) {
  readDraft();
  if (k === "resume") {
    modal(
      t("Perjalanan tersimpan", "Saved journeys"),
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, viewList(
        db.projects.map(
          (v, i) => btn(
            "port:load:" + i,
            /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, ava(v.members[v.lead || 0], 38), /* @__PURE__ */ BloomoraUI.h("div", { className: "fill" }, /* @__PURE__ */ BloomoraUI.h("b", null, esc(v.name)), /* @__PURE__ */ BloomoraUI.h("small", null, esc(v.isle), " · ", v.tasks.filter((a) => a.s === 2).length, "/", v.tasks.length, " ", t("misi", "quests"))), I(v.homecoming ? "Award" : "Compass", 19)),
            "pick"
          )
        ).reverse()
      ), btn(
        "port:import",
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Upload", 17), t("Impor cadangan (JSON)", "Import backup (JSON)")),
        "more"
      ))
    );
    return;
  }
  if (k === "load") return embark(+b);
  return roomAction(k, b);
}
function embark(index, newTrip = false) {
  if (!db.projects[index]) return;
  db.idx = index;
  p = db.projects[index];
  $("#opening")?.pause();
  portOpen = false;
  port.hidden = true;
  BloomoraUI.show("port", "");
  save();
  go(0);
  if (newTrip) {
    log(["membentuk kru", "formed crew"], p.name);
    startStory();
  } else if (p.unbriefed && leader() && (missionIsland() || p.tasks.some((a) => a.core && a.s === 0)))
    briefing();
}
let draft;
const port = $("#port");
function openPort() {
  closeModal();
  clearWarning();
  portOpen = true;
  document.body.className = "harbour";
  port.hidden = false;
  draft = {
    stage: "title",
    name: "",
    av: nextAvatar(),
    paused: stillMode() || db.eco
  };
  BloomoraUI.show(
    "port",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
      "video",
      {
        id: "opening",
        loop: true,
        muted: true,
        playsInline: true,
        poster: "assets/images/harbor.webp",
        "aria-hidden": "true",
        preload: draft.paused ? "none" : "auto",
        src: "assets/video/voyage.mp4"
      }
    ), /* @__PURE__ */ BloomoraUI.h("div", { className: "portTools" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "portTools" })), /* @__PURE__ */ BloomoraUI.h("div", { className: "manifest" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "manifest" })))
  );
  drawPort();
  syncMovie();
}
function syncMovie() {
  let movie = $("#opening");
  if (!movie) return;
  if (draft.paused || document.hidden) movie.pause();
  else
    movie.play().catch(() => {
      if (portOpen && movie.isConnected && !document.hidden && movie.paused) {
        draft.paused = true;
        portControls();
      }
    });
}
function portControls() {
  port.toggleAttribute("data-still", draft.paused);
  BloomoraUI.show(
    "portTools",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, icon(
      "port:movie",
      draft.paused ? "Play" : "Pause",
      draft.paused ? t("Putar video", "Play video") : t("Jeda video", "Pause video"),
      "portRound"
    ), btn(
      "port:language",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Globe", 18), t("ID", "EN")),
      "portRound",
      t("Ganti ke Inggris", "Switch to Indonesian")
    ), icon(
      "port:sound",
      db.mute ? "VolumeX" : "Volume2",
      db.mute ? t("Nyalakan suara", "Sound on") : t("Matikan suara", "Sound off"),
      "portRound"
    ))
  );
}
const savedTrips = () => db.projects.length ? btn(
  "port:resume",
  /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("BookOpen", 18), t("Lanjutkan perjalanan", "Continue journey")),
  "resumeCrew"
) : "";
function drawPort() {
  document.documentElement.lang = t("id", "en");
  document.title = t("Bloomora · Layar Pulang", "Bloomora · Homeward Bound");
  port.className = "at-" + draft.stage;
  portControls();
  const logo = /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "masthead" }, /* @__PURE__ */ BloomoraUI.h("h1", null, "Bloomora"), /* @__PURE__ */ BloomoraUI.h("div", { className: "pennon" }, t("Layar Pulang", "Homeward Bound"))));
  if (draft.stage === "title") {
    BloomoraUI.show(
      "manifest",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(HarborLagoon, null), logo, /* @__PURE__ */ BloomoraUI.h("div", { className: "titleActions" }, btn(
        "port:friends",
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(25), dockRoom(net.current) ? t("Lanjut ke ruang", "Return to room") : t("Petualangan baru", "New adventure")),
        "castOff"
      ), savedTrips(), btn(
        "port:demo",
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Play", 18), t("Mode demo terpandu", "Guided demo mode")),
        "demoLaunch"
      ), /* @__PURE__ */ BloomoraUI.h("div", { className: "portLinks" }, net.current ? btn(
        "social:people",
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Users", 18), t("Teman", "Friends"), mailBadge(net.current)),
        "portHelp"
      ) : "", btn(
        "port:help",
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("CircleHelp", 19), t("Cara bermain", "How to play")),
        "portHelp"
      ))))
    );
    syncDemoGuide();
    return;
  }
  BloomoraUI.show(
    "manifest",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "paperChart book" }, /* @__PURE__ */ BloomoraUI.h("i", { className: "tack left" }), /* @__PURE__ */ BloomoraUI.h("i", { className: "tack right" }), /* @__PURE__ */ BloomoraUI.h(CrewHub, null)))
  );
  syncDemoGuide();
}
function readDraft() {
  const el = port.querySelector('[name="playerName"]');
  if (el) draft.name = el.value;
}
function crewPreview(n) {
  const counts = damagePlan(n);
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("b", null, n + 1, " ", t("kru", "crew"), " · ", n, " ", t("tugas minimal", n === 1 ? "task minimum" : "tasks minimum")), /* @__PURE__ */ BloomoraUI.h("small", null, t("Bagian rusak · ", "Damage · "), counts.map(
    (qty, i) => qty ? component(i).toLowerCase() + (qty > 1 ? " × " + qty : "") : ""
  ).filter(Boolean).join(" · ")));
}
function validation(el, msg) {
  el.setCustomValidity(msg);
  el.reportValidity();
  return false;
}
function showHelp() {
  const tips = db.en ? [
    "Find a player and send a friend request. Select “Open as” to accept as the other player.",
    "Invite friends to your room. Once they join, set sail and assign real tasks.",
    "Play as the assignee, submit a report and complete a short challenge.",
    "The lead reviews crew reports. A chosen member reviews the lead’s own work. Collect materials, rebuild and sail home."
  ] : [
    "Cari pemain dan kirim permintaan. Pilih “Buka sebagai” untuk menjawab dari profil penerima.",
    "Undang teman ke ruang. Setelah mereka bergabung, berlayar dan bagikan tugas.",
    "Main sebagai anggota, tulis laporan, lalu tuntaskan tantangan singkat.",
    "Ketua meninjau laporan anggota. Jika ketua ikut bertugas, anggota yang ditunjuk menilai laporannya. Kumpulkan bahan lalu rakit kapal untuk pulang."
  ];
  modal(
    t("Cara bermain", "How to play"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("ol", { className: "howTo" }, viewList(
      tips.map((s) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("li", null, s)))
    )), /* @__PURE__ */ BloomoraUI.h("p", null, t(
      "Main bergantian di satu browser. Musik mulai setelah interaksi pertama.",
      "Take turns in one browser. Music starts on your first interaction."
    )), btn(
      "port:friends",
      t("Petualangan baru", "New adventure"),
      "green wide"
    ))
  );
}
function roomAction(k, b) {
  if (k === "help") return showHelp();
  if (k === "demo") return startGuidedDemo();
  if (k === "import") return importBackupModal();
  if (k === "sound" || k === "language" || k === "movie") {
    if (k === "sound") {
      db.mute = !db.mute;
      syncAudio();
    }
    if (k === "movie") {
      draft.paused = !draft.paused;
      syncMovie();
    }
    if (k === "language") {
      db.en = !db.en;
      drawPort();
    }
    save();
    portControls();
    port.querySelector('[data-do="port:' + k + '"]')?.focus({
      preventScroll: true
    });
    return;
  }
  if (k === "friends") enterHub();
}
