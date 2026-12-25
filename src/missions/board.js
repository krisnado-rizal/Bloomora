// Generated from components/missions/board.jsx by npm run build.
const pending = () => p.tasks.filter((a) => a.s === 3);
function stateTag(a) {
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("span", { className: "tag s" + a.s }, statuses()[a.s]));
}
function quest(a, card = false) {
  const m = p.members[a.m], d = late(a);
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
    "article",
    {
      draggable: card && a.s !== 2,
      "data-key": a.id,
      className: card ? "card" : "linequest"
    },
    btn(
      "task:" + a.id,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, stateTag(a), /* @__PURE__ */ BloomoraUI.h("span", { className: "rank r" + a.r }, I("Flag", 12), " ", ranks()[a.r])), /* @__PURE__ */ BloomoraUI.h("strong", null, esc(a.title)), /* @__PURE__ */ BloomoraUI.h("div", { className: "meta" }, I("MapPin", 14), " ", nameOf(a.site), " · ", a.h, " ", t("jam", "h")), /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, /* @__PURE__ */ BloomoraUI.h("span", { className: "row" }, ava(m, 27), " ", esc(m.name)), /* @__PURE__ */ BloomoraUI.h("small", { className: d ? "red" : "" }, I("CalendarDays", 14), " ", /* @__PURE__ */ BloomoraUI.h(DueDate, { task: a })))),
      "qbtn"
    )
  ));
}
function TaskBoard() {
  if (missionIsland()) return /* @__PURE__ */ BloomoraUI.h(MissionBoard, null);
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, boardStats(), /* @__PURE__ */ BloomoraUI.h("div", { className: "toolsWrap" }, btn(
    "build",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(17), t("Galangan", "Shipyard")),
    "soft"
  ), tools(), btn(
    "review",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("FileText", 17), t("Laporan", "Reports"), " (", pending().length, ")"),
    "soft"
  )), /* @__PURE__ */ BloomoraUI.h("div", { id: "results", className: "columns" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "results" }, columns())));
}
function columns() {
  return viewList(
    [0, 1, 3, 2].map((i) => {
      let list = p.tasks.filter(
        (a) => (a.s === i || i === 1 && a.s === 4) && matches(a.m, a.title) && (!missionIsland() || matchStatus(a))
      );
      return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "column c" + i, "data-column": i }, /* @__PURE__ */ BloomoraUI.h("h3", null, /* @__PURE__ */ BloomoraUI.h("i", null), statuses()[i], " ", /* @__PURE__ */ BloomoraUI.h("small", null, list.length)), viewList(list.map((a) => quest(a, true))) || empty()));
    })
  );
}
function attemptMove(a, s) {
  if (s === 2) {
    detail(a);
    return;
  }
  if (leader() && !missionIsland() || a.s > 1 || a.m !== p.active) {
    detail(a);
    return;
  }
  if (s === 3) {
    if (a.s === 1 && here(a.site)) reportForm(a);
    else detail(a);
    return;
  }
  if (s === 1 && !here(a.site)) return World.visit(a.site, a.id);
  if (s === 1 || s === 0) {
    a.s = s;
    log(s ? ["memulai", "started"] : ["menunda", "paused"], a.title);
    render();
  }
}
function playAs(a) {
  if (!a || [2, 3].includes(a.s) || a.m === p.lead && !missionIsland()) return;
  p.active = a.m;
  save();
  go(0);
  if (missionIsland()) return arrivalFor(a);
  if (here(a.site)) detail(a);
  else World.visit(a.site, a.id);
}
let ledgerFilter = "all", ledgerView = "list";
function shipStrip() {
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
    "div",
    {
      className: "shipStrip",
      style: {
        "--sections": sections()
      }
    },
    viewList(
      neededParts().map((i) => {
        const assigned = ordersFor(i), count = assigned.filter((a) => a.s === 2).length;
        const label = shortage(i) ? leader() ? t("Bagi tugas", "Assign task") + (shortage(i) > 1 ? " × " + shortage(i) : "") : t("Belum dibagi", "Unassigned") : earned(i) ? t("Siap", "Ready") : count + "/" + assigned.length + " " + t("disetujui", "approved");
        return btn(
          shortage(i) && leader() ? "assignPart:" + i : "partList:" + i,
          /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, partPic(i), /* @__PURE__ */ BloomoraUI.h("span", null, /* @__PURE__ */ BloomoraUI.h("b", null, component(i)), /* @__PURE__ */ BloomoraUI.h("small", null, label)), count && earned(i) ? I("CircleCheck", 17) : ""),
          "shipBox" + (earned(i) && count ? " doneBox" : "")
        );
      })
    )
  ));
}
function MissionBoard() {
  const missing = missingParts();
  const next = myReviews().length ? t(
    "Periksa laporan yang ditandai Ditinjau.",
    "Check submissions marked In review."
  ) : leader() ? t(
    "Pilih Kerjakan untuk tugasmu atau Main sebagai untuk tugas anggota.",
    "Select Start for your task or Play as for a teammate’s task."
  ) : t(
    "Pilih tugasmu untuk pergi ke lokasi.",
    "Select your task to walk to its location."
  );
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "ledgerTop" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "shipIntro" }, sailIcon(29), /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("b", null, t("Progres kapal", "Ship progress"), " · ", cargo(), "/", sections()), /* @__PURE__ */ BloomoraUI.h("small", null, p.homecoming ? t("Kru sudah kembali ke kota.", "The crew is home.") : readyToSail() ? t(
    "Seluruh tugas disetujui. Kapal siap dirakit.",
    "All work approved. Ready to assemble."
  ) : missing.length ? (leader() ? t("Bagi tugas untuk ", "Assign work for ") : t(
    "Menunggu tugas untuk ",
    "Waiting for assignments for "
  )) + missing.map(
    (i) => component(i) + (shortage(i) > 1 ? " × " + shortage(i) : "")
  ).join(", ") + "." : next))), shipStrip()), /* @__PURE__ */ BloomoraUI.h("div", { className: "ledgerNav" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "switchList" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, btn(
    "listMode:list",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("ListChecks", 17), t("Daftar", "List")),
    ledgerView === "list" ? "active" : ""
  ), btn(
    "listMode:cards",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Columns3", 16), t("Papan", "Board")),
    ledgerView === "cards" ? "active" : ""
  ))), tools(), /* @__PURE__ */ BloomoraUI.h(
    "select",
    {
      defaultValue: ledgerFilter,
      id: "statusFilter",
      "aria-label": t("Filter tugas", "Filter work")
    },
    viewList(
      [
        ["all", t("Semua status", "All statuses")],
        ["urgent", t("Segera & terlambat", "Due soon & overdue")],
        ...statuses().map((s, i) => [String(i), s])
      ].map(([v, s]) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("option", { value: v }, s)))
    )
  )), /* @__PURE__ */ BloomoraUI.h("div", { className: "ledgerSub" }, /* @__PURE__ */ BloomoraUI.h("b", null, done, "/", total, " ", t("tugas selesai", "tasks complete")), btn(
    readyToSail() ? "story:outro" : "build",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(17), readyToSail() ? boatLabel() : t("Galangan", "Shipyard")),
    "soft"
  )), /* @__PURE__ */ BloomoraUI.h(
    "div",
    {
      id: "results",
      className: ledgerView === "cards" ? "columns" : "taskList"
    },
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "results" }, ledgerResults())
  ));
}
const matchStatus = (a) => ledgerFilter === "all" || (ledgerFilter === "urgent" ? unresolved(a) && deadline(a) - Date.now() <= 36e5 : String(a.s) === ledgerFilter);
function urgencyOrder(a, b) {
  const priority = (x) => x.s === 2 ? 2 : x.s === 3 ? 1 : 0;
  return priority(a) - priority(b) || byDeadline(a, b);
}
function ledgerResults() {
  if (!missionIsland() || ledgerView === "cards") return columns();
  const tasks = p.tasks.filter((a) => matches(a.m, a.title) && matchStatus(a)).sort(urgencyOrder);
  return viewList(tasks.map((task) => /* @__PURE__ */ BloomoraUI.h(TaskRow, { key: task.id, a: task }))) || empty(
    !p.tasks.length ? t(
      "Belum ada tugas. Pilih bahan kapal di atas untuk memulai.",
      "No work yet. Pick a ship material above to start."
    ) : t("Tidak ada tugas yang cocok.", "No matching tasks.")
  );
}
function TaskRow({ a }) {
  const now = useMissionClock();
  const m = p.members[a.m];
  const act = a.s === 3 ? canReview(a) ? "task:" : "asReviewer:" : a.s === 2 ? "task:" : a.m === p.active ? "startJob:" : "playAs:";
  const label = a.s === 3 ? canReview(a) ? t("Tinjau", "Review") : t("Tinjau sebagai ", "Review as ") + reviewerName(a) : a.s === 2 ? t("Lihat hasil", "View result") : a.m !== p.active ? t("Main sebagai ", "Play as ") + esc(m.name) : a.s === 4 ? t("Perbaiki", "Revise") : a.s === 1 ? t("Kirim hasil", "Report") : t("Kerjakan", "Start");
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("article", { className: "listRow " + clockClass(a, now) }, btn(
    "task:" + a.id,
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, ava(m, 43), /* @__PURE__ */ BloomoraUI.h("span", { className: "taskName" }, /* @__PURE__ */ BloomoraUI.h("b", null, esc(a.title)), /* @__PURE__ */ BloomoraUI.h("small", null, esc(m.name), " · ", rewardText(a.part)))),
    "jobName"
  ), /* @__PURE__ */ BloomoraUI.h("div", { className: "jobDate" }, /* @__PURE__ */ BloomoraUI.h("span", null, I("CalendarClock", 15), " ", /* @__PURE__ */ BloomoraUI.h(DueDate, { task: a })), /* @__PURE__ */ BloomoraUI.h(Countdown, { task: a })), /* @__PURE__ */ BloomoraUI.h("div", null, stateTag(a)), /* @__PURE__ */ BloomoraUI.h("div", { className: "jobDo" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, btn(act + a.id, label, a.s === 2 ? "soft" : "green"), icon(
    "task:" + a.id,
    "ChevronRight",
    t("Detail ", "Details ") + tr(a.title),
    "openJob"
  )))));
}
function refreshList() {
  const region = $("#results");
  if (!region || page !== 1) return;
  region.className = ledgerView === "cards" ? "columns" : "taskList";
  BloomoraUI.show("results", ledgerResults());
}
