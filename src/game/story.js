// Generated from components/game/story.jsx by npm run build.
let journey = null, construction = null;
function stillMode() {
  return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function startStory(end = false, found = null, replay = false) {
  if (end && !readyToSail() || journey) return;
  go(0);
  journey = {
    still: stillMode(),
    installed: {},
    lines: arrivalLines(),
    found,
    replay
  };
  if (found) journey.lines[2] = salvageLines(found);
  document.body.classList.add("cutscene");
  doc.className = "voyage";
  BloomoraUI.show(
    "dialog",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "filmShade" }), /* @__PURE__ */ BloomoraUI.h("div", { className: "curtain" }), /* @__PURE__ */ BloomoraUI.h("div", { className: "filmTop" }, /* @__PURE__ */ BloomoraUI.h("h2", { id: "dialog-title" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "heading" }, I("Compass", 22), " Bloomora")), /* @__PURE__ */ BloomoraUI.h("div", { className: "row filmTools" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "filmTools" }))), /* @__PURE__ */ BloomoraUI.h("div", { className: "repairs" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "repairs" })), /* @__PURE__ */ BloomoraUI.h("div", { className: "caption", "aria-live": "polite", "aria-atomic": "true" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "caption" })))
  );
  setShot(found ? 2 : end ? shipReady() ? 3 : 5 : 0);
  doc.showModal();
}
function filmTools() {
  const f = journey, control = (k, i, txt) => icon("story:" + k, i, txt, "filmControl");
  BloomoraUI.show(
    "filmTools",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, f.shot < 5 ? control(
      "pause",
      f.paused ? "Play" : "Pause",
      f.paused ? t("Putar", "Play") : t("Jeda", "Pause")
    ) : "", control(
      "mute",
      db.mute ? "VolumeX" : "Volume2",
      db.mute ? t("Nyalakan suara", "Sound on") : t("Matikan suara", "Sound off")
    ), f.shot < 5 ? btn("story:skip", t("Lewati", "Skip"), "filmControl skipFilm") : control("close", "X", t("Kembali ke pulau", "Return to island")))
  );
}
function setShot(s) {
  Object.assign(journey, {
    shot: s,
    localTime: 0,
    backdrop: false,
    cue: -1,
    paused: false,
    last: performance.now()
  });
  BloomoraUI.show("repairs", "");
  $(".curtain").style.opacity = "0";
  syncAudio();
  filmTools();
  if (s === 5) {
    repairCaption();
    sound(3);
  } else if (s === 6) {
    arriveHome();
    BloomoraUI.show(
      "caption",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Selamat datang di rumah", "Welcome home")), /* @__PURE__ */ BloomoraUI.h("p", null, esc(p.name), " · ", p.members.length, " ", t("kru", "crew"), " ·", " ", p.tasks.length, " ", t(
        "misi selesai",
        p.tasks.length === 1 ? "quest complete" : "quests complete"
      )), btn(
        "story:close",
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("TreePalm", 18), t("Kunjungi pulau", "Revisit island")),
        "returnHome"
      ))
    );
    sound(3);
  } else speak();
}
function repairCaption() {
  const n = shipCount();
  BloomoraUI.show(
    "caption",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, n === sections() ? t("Kapal siap berlayar!", "Ready to set sail!") : t("Rakit kembali kapal", "Rebuild the boat") + " · " + n + "/" + sections()), /* @__PURE__ */ BloomoraUI.h("p", null, n === sections() ? t("Semua kru, naik ke kapal.", "Everyone, hop on board.") : t(
      "Ketuk tiap ikon palu untuk memasang bagian kapal.",
      "Tap each hammer to fit a part."
    )))
  );
  BloomoraUI.show(
    "repairs",
    neededParts().map((i) => {
      const installed = !!(shipMask() & 1 << i);
      return /* @__PURE__ */ BloomoraUI.h(
        "button",
        {
          key: i,
          type: "button",
          disabled: installed,
          className: "fixPin pin" + i,
          "aria-label": t("Pasang ", "Install ") + component(i),
          "data-do": "story:fix" + i
        },
        installed ? I("Check", 20) : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Hammer", 22), /* @__PURE__ */ BloomoraUI.h("span", null, component(i)))
      );
    })
  );
}
function speak() {
  const f = journey, lines = f.lines[f.shot], i = lines.findLastIndex((l) => l[0] <= f.localTime);
  if (i === f.cue || i < 0) return;
  f.cue = i;
  const [, actor, text] = lines[i];
  BloomoraUI.show(
    "caption",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "spoken" }, f.found ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "recovered" }, partPic(f.found.part), esc(parts[f.found.part]), t(" siap · ", " ready · "), cargo(), "/", sections(), missionIsland() ? f.replay ? "" : " · +1 " + material(f.found.part) : f.replay ? "" : " · +" + gain(f.found)[0] + t(" kayu", " wood") + " · +" + gain(f.found)[1] + t(" batu", " stone"))) : "", /* @__PURE__ */ BloomoraUI.h("div", { className: "speaker" }, ava(actor, 31), " ", esc(actor.name)), /* @__PURE__ */ BloomoraUI.h("p", null, esc(text))))
  );
}
document.addEventListener("visibilitychange", () => {
  if (!journey) return;
  syncAudio();
  journey.last = performance.now();
});
function tickJourney(now) {
  const f = journey, s = f.shot;
  const dt = Math.min(1.5, Math.max(0, (now - f.last) / 1e3));
  f.last = now;
  if (f.paused) return;
  f.localTime += dt;
  if (s === 6 || s === 5 && !shipReady()) return;
  if (s < 5) speak();
  const duration = s === 5 ? f.finishAt : f.found ? 8 : [17.4, 8.54, 16.6, 7.68, 18.95][s];
  const left = duration - f.localTime;
  if (!f.still)
    $(".curtain").style.opacity = s === 4 ? 0 : Math.min(1, Math.max(0, 1 - left / 0.49, 1 - f.localTime / 0.45));
  if (left <= 0) {
    if (s === 2) return endShore();
    setShot(s === 5 ? 3 : s === 4 ? 6 : s + 1);
  }
}
function endShore() {
  if (journey.found && !journey.replay && readyToSail()) {
    journey.found = null;
    return setShot(5);
  }
  stopStory();
}
function stopStory() {
  const needBrief = p.unbriefed && leader() && journey.shot < 3;
  const showDock = journey.found && !journey.replay;
  journey = null;
  syncAudio();
  document.body.classList.remove("cutscene");
  doc.close();
  doc.className = "";
  World.control("home");
  go(0);
  if (needBrief && !showDock) briefing();
  else if (showDock) build();
}
function voyageAction(k) {
  const f = journey;
  if (k === "close") return stopStory();
  if (k === "skip" && f.shot < 5) {
    if (f.shot < 3) return endShore();
    if (shipReady()) {
      setShot(6);
    }
    return;
  }
  if (k === "pause" || k === "mute") {
    if (k === "pause") {
      f.paused = !f.paused;
      f.last = performance.now();
    } else {
      db.mute = !db.mute;
      save();
    }
    syncAudio();
    filmTools();
    doc.querySelector('[data-do="story:' + k + '"]')?.focus({
      preventScroll: true
    });
  }
  if (f.shot === 5 && /^fix[012]$/.test(k)) {
    const i = +k.slice(-1);
    if (!fitPiece(i)) return;
    f.installed[i] = f.localTime;
    sound(3);
    repairCaption();
    if (shipReady()) f.finishAt = f.localTime + 1.96;
  }
}
function storyAction(k) {
  if (k === "menu") return expedition();
  if (k === "preview") {
    go(0);
    panorama = {
      ...p,
      built: Array(atlas.length).fill(1),
      tasks: [],
      decor: [],
      meetings: [],
      reach: 40
    };
    render();
    World.control("home");
    return;
  }
  if (k === "exit") {
    go(0);
    World.control("home");
    return;
  }
  if (k === "intro" || k === "outro") return startStory(k === "outro");
  if (k === "built") return finishConstruction();
  if (!journey) return;
  return voyageAction(k);
}
