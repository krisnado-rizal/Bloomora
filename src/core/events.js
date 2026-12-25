// Generated from components/core/events.jsx by npm run build.
async function handleForm(e) {
  e.preventDefault();
  if (!e.target.dataset.form) return;
  const f = e.target, [type, k] = f.dataset.form.split(":"), v = Object.fromEntries(new FormData(f));
  for (let x in v) if (typeof v[x] === "string") v[x] = v[x].trim();
  if (type === "social") return socialSubmit(k, f, v);
  if (type === "backup" && k === "import") {
    const file = v.backup;
    if (!file || !file.size) {
      const err = $("#backupError");
      if (err)
        err.textContent = t(
          "Pilih file .json terlebih dahulu.",
          "Choose a .json file first."
        );
      return;
    }
    const text = await file.text();
    const res = importBackupText(text);
    if (!res.ok) {
      const err = $("#backupError");
      if (err) err.textContent = res.error;
    }
    return;
  }
  if (type === "brief") return briefCrew(v);
  if (["report", "decision"].includes(type))
    return submitWork(f, type, k, v, e.submitter?.value);
  if ((type === "task" || type === "rename") && !leader()) return;
  if (type === "member" && k === "new") return inviteFriends();
  if (type === "member" && !leader() && +k !== p.active) return;
  if (type === "rename") {
    if (v.name !== tr(p.name)) p.name = v.name;
    p.isle = v.isle;
    if (roomById(p.roomId)) roomById(p.roomId).name = p.name;
    log(["mengubah proyek", "updated project"], p.name);
  }
  let growth = "";
  if (type === "member") {
    if (p.members.some(
      (m, i) => i !== +k && m.name.toLowerCase() === v.name.toLowerCase()
    )) {
      f.elements.name.setCustomValidity(
        t("Nama sudah dipakai", "Name already taken")
      );
      f.reportValidity();
      return;
    }
    Object.assign(p.members[k], {
      name: v.name,
      av: chosen,
      cap: +v.cap
    });
    log(
      k === "new" ? ["menambahkan", "added"] : ["memperbarui profil", "updated profile"],
      v.name
    );
    if (k === "new") growth = advanceFrontier();
  }
  if (type === "task") {
    if (missionIsland()) return saveOrder(f, k, v);
    if (+v.m === p.lead) return;
    let origin = p.meetings.find((r) => r.id === v.meeting && r.end);
    let a = p.tasks.find((a2) => a2.id === k);
    if (a && a.s >= 2) return;
    if (!a) {
      a = {
        id: uid(),
        paid: false,
        s: 0,
        reports: [],
        pause: 0
      };
      p.tasks.unshift(a);
      if (p.homecoming) p.ship = 0;
      p.homecoming = 0;
    }
    if (!a.core) a.part = +v.part || 0;
    if (origin) a.meeting = origin.id;
    if (a.m !== void 0 && a.m !== +v.m)
      log(
        [
          "mengalihkan ke " + p.members[+v.m].name,
          "reassigned to " + p.members[+v.m].name
        ],
        a.title
      );
    Object.assign(a, {
      title: tr(a.title) === v.title ? a.title : v.title,
      site: +v.site,
      note: tr(a.note) === v.note ? a.note : v.note,
      m: +v.m,
      h: +v.h,
      r: +v.r,
      d: v.d,
      clock: v.clock
    });
    who = -1;
    query = "";
    filter = 0;
    log(
      k === "new" ? ["membagi misi", "assigned quest"] : ["mengedit", "edited"],
      a.title
    );
    growth = advanceFrontier();
    go(1);
    toast(growth || t("Misi tersimpan", "Quest saved"));
    return;
  }
  closeModal();
  render();
  toast(growth || t("Tersimpan", "Saved"));
}
function handleInput(e) {
  if (e.target.id === "findSailor") return filterSailors(e.target);
  if (e.target.id === "roomName") hub.roomName = e.target.value;
  if (portOpen && e.target.form) {
    for (const el of e.target.form.elements) el.setCustomValidity?.("");
    return;
  }
  if (doc.open && e.target.form?.dataset.form) {
    let f = e.target.form;
    for (const el of f.elements) el.setCustomValidity?.("");
    if (missionIsland() && f.dataset.form.startsWith("report:")) saveDraft(f);
    if ($("#capacity"))
      capacityPreview(
        p.tasks.find((a) => a.id === f.dataset.form.split(":")[1])
      );
  }
  if (e.target.id === "statusFilter") {
    ledgerFilter = e.target.value;
    refreshList();
    return;
  }
  if (e.target.id === "search") {
    query = e.target.value;
    BloomoraUI.show("results", page === 1 ? ledgerResults() : logs());
    return;
  }
  if (e.target.id === "who") {
    who = +e.target.value;
    BloomoraUI.show("results", page === 1 ? ledgerResults() : logs());
  }
}
function handleAction(e) {
  let el = e.target.closest("[data-do]");
  if (!el) return;
  let [act, k, b] = el.dataset.do.split(":"), a = p?.tasks.find((a2) => a2.id === k);
  if (["port", "playAs", "brief", "gear", "logScene"].includes(act))
    return shipActions(act, k, b, el);
  if (act === "demoGuide") return demoGuideAction(k);
  if (act === "social") return socialAction(k, b);
  if (act === "close" && (voiceSession || voiceGuestKey)) return leaveVoice();
  if (portOpen && act !== "close") return;
  if (missionClicks(act, k, el)) return;
  if (act === "story") return storyAction(k);
  if (act.startsWith("meet")) return councilAction(act, k, b);
  switch (act) {
    case "nav":
      go(+k);
      break;
    case "language":
      closeModal();
      db.en = !db.en;
      save();
      render();
      break;
    case "close":
      closeModal();
      break;
    case "newProject":
      editProject(false);
      break;
    case "rename":
      editProject(true);
      break;
    case "projects":
      projects();
      break;
    case "switch":
      db.idx = +k;
      save();
      go(0);
      break;
    case "profile":
      profile();
      break;
    case "person":
      p.active = +k;
      save();
      closeModal();
      render();
      toast(me.name);
      break;
    case "member":
      if (k === "new") return inviteFriends();
      editMember(k);
      break;
    case "avatar":
      chosen = +k;
      $(".chosen").classList.remove("chosen");
      el.classList.add("chosen");
      break;
    case "task":
      if (k === "new") editTask(k);
      else detail(a);
      break;
    case "add":
      editTask("new", +k);
      break;
    case "delete":
      modal(
        t("Hapus misi ini?", "Delete this quest?"),
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("p", null, esc(a.title)), /* @__PURE__ */ BloomoraUI.h("div", { className: "row" }, btn("task:" + k, t("Batal", "Cancel"), "soft"), btn("remove:" + k, t("Hapus", "Delete"), "remove")))
      );
      break;
    case "remove":
      if (!leader() || a.s >= 2 || a.core && (!missionIsland() || a.reports.length))
        return;
      removeAttachments(a.reports.map((r) => r.file?.id)).catch(() => {
      });
      p.tasks = p.tasks.filter((x) => x !== a);
      log(["menghapus", "deleted"], a.title);
      if (readyToSail() && !p.homecoming) return completeTrip();
      closeModal();
      render();
      break;
    case "balance":
      balanceDialog();
      break;
    case "move":
      if (!leader() || a.s >= 2 || !p.members[+b] || +b === p.lead) return;
      delete a.reviewer;
      delete a.draft;
      delete a.notified;
      a.m = +b;
      log(
        [
          "mengalihkan misi ke " + p.members[b].name,
          "reassigned to " + p.members[b].name
        ],
        a.title
      );
      closeModal();
      render();
      toast(t("Misi dialihkan", "Quest reassigned"));
      break;
    case "guide":
      guide();
      break;
    default:
      gameAction(act, k, b, a);
  }
}
doc.onclose = () => {
  if (!doc.open) {
    game = null;
    disposeVoice();
    BloomoraUI.show("dialog", null);
  }
};
document.ondragstart = (e) => {
  let a = e.target.closest("[draggable]");
  if (a) {
    dragID = a.dataset.key;
    e.dataTransfer.setData("text/plain", dragID);
  }
};
document.ondragover = (e) => {
  let c = e.target.closest(".column");
  if (c && dragID) {
    e.preventDefault();
    c.classList.add("over");
  }
};
document.ondragleave = (e) => {
  let c = e.target.closest(".column");
  if (c && !c.contains(e.relatedTarget)) c.classList.remove("over");
};
document.ondragend = () => {
  dragID = null;
  document.querySelectorAll(".over").forEach((x) => x.classList.remove("over"));
};
document.ondrop = (e) => {
  let c = e.target.closest(".column");
  if (c && dragID) {
    e.preventDefault();
    let a = p.tasks.find((a2) => a2.id === dragID);
    if (a && a.s !== +c.dataset.column) attemptMove(a, +c.dataset.column);
    document.ondragend();
  }
};
function shipActions(act, k, b, el) {
  if (act === "port") return portAction(k, b);
  if (act === "playAs") return playAs(p.tasks.find((x) => x.id === k));
  if (act === "brief") return briefing();
  if (act === "gear") return missionIsland() ? missionDock() : equipment();
  if (act === "logScene") {
    const a = p.tasks.find((x) => x.id === k && x.core && x.s === 2);
    if (a) startStory(false, a, true);
  }
}
function missionClicks(act, k, el) {
  switch (act) {
    case "offset":
      setDeadline(k, el);
      break;
    case "listMode":
      ledgerView = k;
      render();
      break;
    case "assignPart":
      customOrder("new", null, +k);
      break;
    case "partList":
      partJobs(+k);
      break;
    case "startJob":
      arrivalFor(p.tasks.find((a) => a.id === k));
      break;
    case "alerts":
      reminderList();
      break;
    case "dismissWarning":
      clearWarning();
      break;
    case "backDraft":
      backDraft();
      break;
    case "deliver":
      deliver();
      break;
    default:
      return false;
  }
  return true;
}
function gameAction(act, k, b, a) {
  if (future && !["exitFuture", "camera"].includes(act)) return;
  let i = +k;
  switch (act) {
    case "future":
      go(0);
      future = i;
      World.control("home");
      render();
      break;
    case "exitFuture":
      future = 0;
      render();
      break;
    case "collapse":
      collapsed = !collapsed;
      render();
      break;
    case "camera":
      World.control(k);
      break;
    case "camMode":
      db.cam = db.cam === "center" ? "zone" : "center";
      save();
      World.followNow?.();
      settings();
      break;
    case "settingsLang":
      db.en = !db.en;
      save();
      render();
      settings();
      break;
    case "settingsAudio":
      db.mute = !db.mute;
      syncAudio();
      save();
      sound(2);
      render();
      settings();
      break;
    case "eco":
      db.eco = !db.eco;
      save();
      World.resize();
      settings();
      break;
    case "score":
      db.noMusic = !db.noMusic;
      if (!db.noMusic) db.mute = false;
      save();
      syncAudio();
      render();
      settings();
      break;
    case "audio":
      db.mute = !db.mute;
      syncAudio();
      save();
      sound(2);
      closeModal();
      render();
      break;
    case "settings":
      settings();
      break;
    case "play":
      play();
      break;
    case "explore":
      go(0);
      break;
    case "impact":
      impact(i || 0);
      break;
    case "build":
      build();
      break;
    case "construct":
      construct(i);
      break;
    case "shop":
      shop();
      break;
    case "demoCoins":
      me.gold += 100;
      save();
      render();
      shop();
      sound(2);
      break;
    case "demoStart":
      launchDemo();
      break;
    case "guidedDemo":
      startGuidedDemo();
      break;
    case "backupExport":
      exportBackup();
      break;
    case "backupImport":
      importBackupModal();
      break;
    case "resetAsk":
      confirmResetModal();
      break;
    case "resetConfirm":
      resetAllData();
      break;
    case "putaway":
      p.decor = p.decor.filter((a2) => a2.j !== i);
      save();
      render();
      shop();
      break;
    case "buy":
      if (!p.owned.includes(i) && me.gold < goodies[i][1]) {
        $(".store p").textContent = t("Koin belum cukup", "Not enough coins");
        return;
      }
      go(0);
      placing = i;
      preview = {
        x: 2,
        z: 0
      };
      render();
      break;
    case "cancelPlace":
      endPlace();
      break;
    case "visit":
      World.visit(i, b);
      break;
    case "mine":
      trackerDialog();
      break;
    case "edit":
      editTask(k);
      break;
    case "review":
      review();
      break;
    case "asReviewer":
      if (!a || a.s !== 3 || !p.members[reviewerFor(a)]) return;
      p.active = reviewerFor(a);
      save();
      render();
      detail(a);
      break;
    case "write":
      reportForm(a);
      break;
    case "begin":
      if (missionIsland()) return arrivalFor(a);
      if (a.m === p.active && here(a.site) && a.s === 0) {
        a.s = 1;
        log(["memulai", "started"], a.title);
        render();
        reportForm(a);
      }
      break;
  }
}
