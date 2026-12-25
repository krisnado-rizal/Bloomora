// Generated from components/team/meetings.jsx by npm run build.
const liveMeeting = () => p.meetings.find((r) => !r.end);
const hasHall = () => !!p.built[0] && damage(0) < 2;
const venue = (hall) => tr(hall ? lots[0].name : terrainNames[0]);
const attendance = (r) => r.attendees.map((i) => esc(p.members[i]?.name || "—")).join(", ");
function councilHUD() {
  const r = liveMeeting();
  let label = r ? r.attendees.includes(p.active) ? t("Ruang suara", "Voice room") : t("Gabung suara", "Join now") : t("Suara", "Voice");
  if (missionIsland())
    return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "councilHUD" }, r ? btn(
      "meetGo",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Radio", 20), label),
      "panel ringing"
    ) : "", btn(
      "nav:3",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("ChartNoAxesColumn", 20), t("Ringkasan", "Overview")),
      "panel"
    ), btn(
      "story:menu",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Compass", 20), t("Jurnal", "Journal")),
      "panel tripBtn"
    )));
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "councilHUD" }, btn(
    "meetGo",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Radio", 20), label),
    "panel callBell" + (r ? " ringing" : "")
  ), btn(
    "nav:3",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("ChartNoAxesColumn", 20), t("Ringkasan", "Overview")),
    "panel"
  ), btn(
    "story:menu",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Compass", 20), t("Ekspedisi", "Expedition")),
    "panel tripBtn"
  )));
}
function councilButton() {
  return btn(
    "meetGo",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Radio"), liveMeeting() ? t("Masuk ruang suara", "Join voice room") : leader() ? t("Buka ruang suara", "Open voice room") : t("Ruang suara", "Voice room")),
    "green wide"
  );
}
function chatList(r) {
  return viewList(
    r.messages.map(({ m, text, time }) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "bubble " + (m === p.active ? "self" : "") }, ava(
      p.members[m] || {
        name: "—",
        av: 0
      },
      30
    ), /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("small", null, /* @__PURE__ */ BloomoraUI.h("b", null, esc(p.members[m]?.name || "—")), " ·", " ", new Date(time).toLocaleTimeString(t("id-ID", "en-GB"), {
      hour: "2-digit",
      minute: "2-digit"
    })), /* @__PURE__ */ BloomoraUI.h("p", null, esc(text))))))
  ) || empty(
    t(
      "Belum ada pesan. Mulai diskusi tim!",
      "No messages yet. Start the discussion!"
    )
  );
}
function minuteRows() {
  return viewList(
    p.meetings.map(
      (r) => btn(
        r.end ? "meetMinutes:" + r.id : "meetGo",
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I(r.end ? "NotebookText" : "Radio"), /* @__PURE__ */ BloomoraUI.h("div", { className: "fill" }, /* @__PURE__ */ BloomoraUI.h("b", null, esc(r.topic)), /* @__PURE__ */ BloomoraUI.h("small", null, r.end ? detailedTime(r.end) : t("Sedang berlangsung", "In progress"), " ", "· ", venue(r.place), " · ", r.attendees.length, " ", t("hadir", "present"))), I("ChevronRight", 15)),
        "pick"
      )
    )
  ) || empty(t("Belum ada sesi suara", "No sessions yet"));
}
function minutes(r) {
  let tasks = p.tasks.filter((a) => a.meeting === r.id);
  modal(
    t("Catatan kru", "Crew notes"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, esc(r.topic)), /* @__PURE__ */ BloomoraUI.h("small", null, venue(r.place), " · ", detailedTime(r.start), " – ", detailedTime(r.end)), /* @__PURE__ */ BloomoraUI.h("p", null, t("Hadir", "Present"), " · ", attendance(r)), r.agenda ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("p", { className: "agenda" }, esc(r.agenda))) : "", /* @__PURE__ */ BloomoraUI.h("div", { className: "paper" }, /* @__PURE__ */ BloomoraUI.h("b", null, t("Keputusan tim", "Team decision")), /* @__PURE__ */ BloomoraUI.h("p", null, esc(r.decision || t("Tanpa catatan", "No notes")))), leader() ? btn(
      "meetTask:" + r.id,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Plus"), t("Buat misi dari keputusan", "Turn decision into quest")),
      "green wide"
    ) : "", tasks.length ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Tindak lanjut", "Follow-up"), " · ", tasks.length), viewList(tasks.map((a) => quest(a)))) : "", /* @__PURE__ */ BloomoraUI.h("details", null, /* @__PURE__ */ BloomoraUI.h("summary", null, t("Percakapan", "Conversation"), " (", r.messages.length, ")"), /* @__PURE__ */ BloomoraUI.h("div", { className: "thread" }, chatList(r))), btn(
      "meetHistory",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("History", 17), t("Riwayat ruang", "Room history")),
      "more"
    ))
  );
}
function markAttendance(r, seat) {
  if (r !== liveMeeting() || !p.members[seat] || r.attendees.includes(seat))
    return;
  r.attendees.push(seat);
  log(["masuk ruang suara", "joined voice room"], r.topic, seat);
}
function appendChat(r, m, text) {
  if (!r || r !== liveMeeting() || !p.members[m] || !r.attendees.includes(m) || typeof text !== "string" || !text.trim() || text.length > 500)
    return false;
  r.messages.push({
    m,
    text: text.trim(),
    time: Date.now()
  });
  save();
  return true;
}
function councilArrival() {
  const r = liveMeeting();
  if (r) {
    markAttendance(r, p.active);
    render();
    return room(r);
  }
  if (leader()) return councilSubmit("call");
  modal(
    t("Ruang suara", "Voice room"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, empty(
      t(
        "Belum ada ruang aktif. Ketua bisa membuka ruang untuk seluruh kru.",
        "No active room. The lead can open one for everyone."
      )
    ), btn(
      "meetAs:" + p.lead,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Crown"), t("Jadi ketua & buka ruang", "Switch to lead & open room")),
      "green wide"
    ), btn(
      "meetHistory",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("History"), t("Riwayat ruang", "Room history")),
      "more"
    ))
  );
}
function councilSubmit(type, k, v = {}) {
  if (!leader()) return;
  const r = liveMeeting();
  if (type === "call" && !r) {
    const session = {
      id: uid(),
      host: p.active,
      topic: t("Ruang kru", "Crew room") + " · " + tr(p.name) + " #" + (p.meetings.length + 1),
      place: hasHall(),
      agenda: "",
      start: Date.now(),
      end: 0,
      attendees: [p.active],
      messages: [],
      decision: ""
    };
    p.meetings.unshift(session);
    log(["membuka ruang suara", "opened a voice room"], session.topic);
    render();
    return room(session);
  }
  if (type !== "finish" || !r || k !== r.id || !r.attendees.includes(p.active))
    return;
  r.decision = (v.decision || "").trim().slice(0, 700);
  r.end = Date.now();
  delete r.link;
  disposeVoice();
  log(["menutup ruang suara", "closed the voice room"], r.topic);
  render();
  minutes(r);
}
function councilAction(act, k) {
  if (act === "meetAs") {
    if (!p.members[+k]) return;
    p.active = +k;
    save();
    render();
  }
  if (act === "meetGo" || act === "meetAs") {
    if (page) go(0);
    return councilArrival();
  }
  if (act === "meetHistory")
    return modal(
      t("Riwayat ruang", "Room history"),
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, councilButton(), minuteRows())
    );
  const old = p.meetings.find((r) => r.id === k && r.end);
  if (!old) return;
  if (act === "meetMinutes") return minutes(old);
  if (act === "meetTask" && leader()) return editTask("new", 0, old);
}
