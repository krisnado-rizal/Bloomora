// Generated from components/team/activity.jsx by npm run build.
function tools() {
  const memberItems = [
    ["-1", t("Semua anggota", "All members")],
    ...p.members.map((m, i) => [String(i), esc(m.name)])
  ];
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "tools" }, /* @__PURE__ */ BloomoraUI.h("label", { className: "searchBox" }, I("Search", 17), /* @__PURE__ */ BloomoraUI.h(
    "input",
    {
      id: "search",
      type: "search",
      placeholder: t("Cari tugas atau aktivitas", "Search tasks or activity") + "…",
      "aria-label": t("Cari", "Search"),
      defaultValue: esc(query)
    }
  )), /* @__PURE__ */ BloomoraUI.h(
    FilterSelect,
    {
      id: "who",
      iconName: "Users",
      value: String(who),
      label: t("Filter anggota", "Filter by member"),
      options: memberItems,
      onSelect: (val) => {
        who = +val;
        render();
      }
    }
  )));
}
const matches = (m, x) => (who === -1 || m === who) && tr(x).toLowerCase().includes(query.toLowerCase());
function CrewActivity() {
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, summaryPanel(), tools(), /* @__PURE__ */ BloomoraUI.h("section", { id: "results" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "results" }, logs())));
}
function logs() {
  return viewList(
    p.logs.filter(
      (a) => matches(
        a.m,
        [p.members[a.m].name, tr(a.action), tr(a.obj)].join(" ")
      )
    ).map((a) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "log" }, ava(p.members[a.m]), /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("b", null, esc(p.members[a.m].name)), " ", esc(a.action), " ", /* @__PURE__ */ BloomoraUI.h("b", null, esc(a.obj)), /* @__PURE__ */ BloomoraUI.h("small", null, new Date(a.time).toLocaleString(t("id-ID", "en-GB"), {
      dateStyle: "medium",
      timeStyle: "short"
    }))))))
  ) || empty(t("Belum ada aktivitas", "No activity yet"));
}
function boardStats() {
  const lost = p.tasks.filter((a) => late(a)).length;
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "questSummary" }, /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, /* @__PURE__ */ BloomoraUI.h("b", null, done, "/", total, " ", t("misi selesai", "quests done")), /* @__PURE__ */ BloomoraUI.h("b", null, percent, "%")), progress(percent)), /* @__PURE__ */ BloomoraUI.h("span", { className: lost ? "red" : "" }, I("CalendarClock", 16), " ", lost, " ", t("terlambat", "overdue")), btn(
    "meetHistory",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("NotebookText", 17), t("Riwayat suara", "Voice history")),
    "soft"
  ), btn(
    "nav:3",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("ChartNoAxesColumn", 17), t("Ringkasan", "Overview")),
    "soft"
  )));
}
function summaryPanel() {
  const lateList = p.tasks.filter((a) => late(a)), review = pending();
  const next = p.tasks.filter((a) => a.s !== 2 && a.s !== 3).sort(byDeadline)[0];
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "reportGrid" }, /* @__PURE__ */ BloomoraUI.h("section", null, /* @__PURE__ */ BloomoraUI.h("h3", null, I("ChartPie"), t("Progres tim", "Team progress")), /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, /* @__PURE__ */ BloomoraUI.h("strong", null, percent, "%"), /* @__PURE__ */ BloomoraUI.h("b", null, done, " / ", total, " ", t("selesai", "done"))), progress(percent), /* @__PURE__ */ BloomoraUI.h("div", { className: "statsBtns" }, btn(
    "review",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("ClipboardCheck", 17), review.length, " ", t("ditinjau", "in review")),
    "soft"
  ), btn(
    "impact",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("CalendarClock", 17), lateList.length, " ", t("terlambat", "overdue")),
    "soft"
  )), next ? btn(
    "task:" + next.id,
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Flag", 18), /* @__PURE__ */ BloomoraUI.h("div", { className: "fill" }, /* @__PURE__ */ BloomoraUI.h("small", null, t("Prioritas tenggat", "Next deadline"), " ·", " ", dueLabel(next)), /* @__PURE__ */ BloomoraUI.h("b", null, esc(next.title))), I("ChevronRight", 14)),
    "pick"
  ) : "", viewList(
    p.members.map((m, i) => {
      const assigned = p.tasks.filter((a) => a.m === i), n = assigned.filter((a) => a.s === 2).length;
      const label = i === p.lead && !assigned.length ? t("Ketua", "Lead") : n + "/" + assigned.length + " " + t("selesai", "done");
      return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "contributor" }, ava(m, 33), /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("b", null, esc(m.name)), /* @__PURE__ */ BloomoraUI.h("small", null, label)), /* @__PURE__ */ BloomoraUI.h("div", null, i === p.lead ? I("Crown", 18) : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("small", { className: load(i) > m.cap ? "red" : "" }, load(i), " / ", m.cap, " ", t("jam aktif", "active h")), progress(100 * load(i) / m.cap)))));
    })
  ), btn(
    "nav:2",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, t("Atur beban tim", "Manage workload"), I("ArrowRight", 17)),
    "more"
  )), /* @__PURE__ */ BloomoraUI.h("section", null, /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, /* @__PURE__ */ BloomoraUI.h("h3", null, I("MessagesSquare"), t("Ruang suara", "Voice room")), btn(
    "meetGo",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I(liveMeeting() ? "Radio" : "Bell", 17), liveMeeting() ? t("Gabung", "Join") : t("Buka ruang", "Open room")),
    "green"
  )), /* @__PURE__ */ BloomoraUI.h("p", null, t("Lokasi", "Venue"), " · ", venue(hasHall())), /* @__PURE__ */ BloomoraUI.h("div", { className: "summaryMinutes" }, minuteRows()), missionIsland() ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, sailIcon(22), t("Galangan", "Shipyard"), " · ", cargo(), "/", sections()), shipStrip(), /* @__PURE__ */ BloomoraUI.h("small", null, sizeLabel())) : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, I("Hammer"), t("Peralatan pelayaran", "Sailing equipment"), " ·", " ", p.built.filter(Boolean).length, "/", lots.length), /* @__PURE__ */ BloomoraUI.h("small", null, sizeLabel()), /* @__PURE__ */ BloomoraUI.h("div", { className: "row" }, amt(1, p.wood), " ", amt(2, p.rock), " ", btn(
    "gear",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, t("Lihat lokasi", "See sites"), I("ArrowRight", 16)),
    "more"
  ))), " ")), /* @__PURE__ */ BloomoraUI.h("h2", { className: "logTitle" }, I("History"), " ", t("Aktivitas tim", "Team activity")));
}
