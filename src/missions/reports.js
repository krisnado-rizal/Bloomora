// Generated from components/missions/reports.jsx by npm run build.
function review() {
  const mine = myReviews(), queue = pending().filter((a) => !canReview(a));
  modal(
    t("Laporan masuk", "Review inbox"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, mine.length > 0 && /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, I("FileText", 18), " ", t("Perlu kamu tinjau", "For you to review"), " ·", " ", mine.length), viewList(mine.map((a) => quest(a)))), queue.length > 0 && /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Menunggu peninjau lain", "Awaiting other reviewers")), queue.map((a) => /* @__PURE__ */ BloomoraUI.h("div", { className: "waitingReview", key: a.id }, quest(a), btn(
      "asReviewer:" + a.id,
      t("Tinjau sebagai ", "Review as ") + reviewerName(a),
      "soft wide"
    )))), !mine.length && !queue.length && empty(t("Semua laporan sudah diperiksa", "No pending reports")), btn("nav:1", t("Lihat tugas", "View tasks"), "more"))
  );
}
function detailedTime(n) {
  return new Date(n).toLocaleString(t("id-ID", "en-GB"), {
    dateStyle: "medium",
    timeStyle: "short"
  });
}
function reports(a) {
  return viewList(
    a.reports.slice().reverse().map((r, j) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "paper" }, /* @__PURE__ */ BloomoraUI.h("b", null, t("Laporan", "Report"), " #", a.reports.length - j, " ·", " ", esc(p.members[r.m].name)), /* @__PURE__ */ BloomoraUI.h("small", null, detailedTime(r.time)), /* @__PURE__ */ BloomoraUI.h("p", null, esc(r.body)), r.link && validLink(r.link) ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
      "a",
      {
        className: "source soft",
        target: "_blank",
        rel: "noopener noreferrer",
        href: esc(r.link)
      },
      I("ExternalLink", 16),
      t("Buka tautan", "Open link")
    )) : "", r.file ? /* @__PURE__ */ BloomoraUI.h(Attachment, { file: r.file }) : "", r.reviewed ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "response" }, I(r.ok ? "CircleCheck" : "Pencil", 17), " ", /* @__PURE__ */ BloomoraUI.h("b", null, esc(p.members[r.reviewer].name), " ·", " ", r.ok ? t("Disetujui", "Approved") : t("Revisi", "Revise")), /* @__PURE__ */ BloomoraUI.h("small", null, detailedTime(r.reviewed)), /* @__PURE__ */ BloomoraUI.h("p", null, esc(r.feedback)))) : "")))
  );
}
function detail(a) {
  if (!a) return;
  let mine = a.m === p.active, active = a.s !== 2 && a.s !== 3, d = late(a), [w, s] = gain(a);
  let action = "";
  if (active && mine && (!leader() || missionIsland())) {
    action = !here(a.site) ? btn(
      "visit:" + a.site + ":" + a.id,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Footprints"), t("Jalan ke ", "Walk to "), nameOf(a.site)),
      "green wide"
    ) : a.s === 0 ? btn(
      "begin:" + a.id,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Play"), t("Mulai misi", "Start quest")),
      "green wide"
    ) : btn(
      "write:" + a.id,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Send", 17), missionIsland() ? a.s === 4 ? t("Perbaiki laporan", "Revise report") : t("Kirim hasil", "Submit work") : a.core && !a.solved ? t("Lanjutkan misi", "Continue quest") : t("Kirim laporan", "Submit report")),
      "green wide"
    );
  }
  if (active && mine && leader() && !missionIsland())
    action = /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("p", null, t(
      "Alihkan misi lama ini ke anggota melalui Edit misi.",
      "Use Edit quest to reassign this legacy quest to a member."
    )));
  if (active && !mine)
    action = btn(
      "playAs:" + a.id,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Footprints", 18), t("Main sebagai ", "Play as "), esc(p.members[a.m].name)),
      "green wide"
    );
  if (a.s === 3)
    action = canReview(a) ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("form", { "data-form": "decision:" + a.id }, /* @__PURE__ */ BloomoraUI.h("label", null, t("Catatan peninjau", "Review notes"), /* @__PURE__ */ BloomoraUI.h(
      "textarea",
      {
        maxLength: "900",
        name: "feedback",
        defaultValue: esc(demoFill("reviewNote", a)),
        placeholder: t(
          "Wajib untuk permintaan revisi",
          "Required for revision requests"
        )
      }
    )), /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, /* @__PURE__ */ BloomoraUI.h("button", { value: "revise", className: "soft" }, I("Pencil", 16), " ", t("Minta revisi", "Revise")), /* @__PURE__ */ BloomoraUI.h("button", { value: "approve", className: "green" }, I("Check"), " ", t("Setujui", "Approve"))))) : btn(
      "asReviewer:" + a.id,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Crown", 17), t("Tinjau sebagai ", "Review as "), reviewerName(a)),
      "green wide"
    );
  modal(
    esc(a.title),
    /* @__PURE__ */ BloomoraUI.h("div", { className: "detailBody" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "detailHead" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "detailOwner" }, ava(p.members[a.m], 44), /* @__PURE__ */ BloomoraUI.h("div", { className: "detailWho" }, /* @__PURE__ */ BloomoraUI.h("b", null, esc(p.members[a.m].name)), missionIsland() ? /* @__PURE__ */ BloomoraUI.h("small", { className: "reviewerName" }, I("Crown", 13), reviewLabel(a)) : /* @__PURE__ */ BloomoraUI.h("small", null, role(a.m)))), /* @__PURE__ */ BloomoraUI.h("div", { className: "detailTags" }, stateTag(a), /* @__PURE__ */ BloomoraUI.h("span", { className: "rank r" + a.r }, I("Flag", 12), " ", ranks()[a.r]))), missionIsland() ? jobHint(a) : a.part != null ? /* @__PURE__ */ BloomoraUI.h("div", { className: "partInfo" }, partPic(a.part), a.core ? t("Komponen · ", "Component · ") : t("Mendukung · ", "Supports · "), tr(parts[a.part])) : null, /* @__PURE__ */ BloomoraUI.h("div", { className: "detailMeta" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "metaTile" }, /* @__PURE__ */ BloomoraUI.h("span", { className: "metaLabel" }, I("MapPin", 14), " ", t("Lokasi", "Location")), /* @__PURE__ */ BloomoraUI.h("b", null, nameOf(a.site))), /* @__PURE__ */ BloomoraUI.h("div", { className: "metaTile" }, /* @__PURE__ */ BloomoraUI.h("span", { className: "metaLabel" }, I("CalendarClock", 14), " ", t("Tenggat", "Due")), /* @__PURE__ */ BloomoraUI.h("b", null, /* @__PURE__ */ BloomoraUI.h(DueDate, { task: a })), /* @__PURE__ */ BloomoraUI.h(Countdown, { task: a })), /* @__PURE__ */ BloomoraUI.h("div", { className: "metaTile" }, /* @__PURE__ */ BloomoraUI.h("span", { className: "metaLabel" }, I("Clock3", 14), " ", t("Estimasi", "Estimate")), /* @__PURE__ */ BloomoraUI.h("b", null, a.h, " ", t("jam", "h"))), /* @__PURE__ */ BloomoraUI.h("div", { className: "metaTile" }, /* @__PURE__ */ BloomoraUI.h("span", { className: "metaLabel" }, I("Coins", 14), " ", t("Hadiah", "Reward")), /* @__PURE__ */ BloomoraUI.h("b", null, "+", a.h * 10, " XP · +", a.h * 5, " ", t("koin", "coins")))), a.meeting ? btn(
      "meetMinutes:" + a.meeting,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("NotebookText", 16), t("Buka catatan kru", "Crew notes")),
      "soft wide"
    ) : null, a.note ? /* @__PURE__ */ BloomoraUI.h("div", { className: "detailNote" }, /* @__PURE__ */ BloomoraUI.h("small", null, t("Catatan tugas", "Task notes")), /* @__PURE__ */ BloomoraUI.h("p", { className: "note" }, esc(a.note))) : null, d && !missionIsland() ? /* @__PURE__ */ BloomoraUI.h("div", { className: "dangerText" }, stateName(a.site), " · ", t("Terlambat ", "Late by "), d, t(" hari", " day(s)")) : null, a.s === 3 ? /* @__PURE__ */ BloomoraUI.h("div", { className: "pauseBanner" }, I("Clock3", 16), /* @__PURE__ */ BloomoraUI.h("span", null, t(
      "Waktu keterlambatan dibekukan selama laporan ditinjau.",
      "The late timer is paused during review."
    ))) : null, a.pause > 0 && active && !missionIsland() ? /* @__PURE__ */ BloomoraUI.h("small", null, t("Batas setelah jeda penilaian", "Deadline after review pause"), " ·", " ", detailedTime(deadline(a))) : null, !missionIsland() ? /* @__PURE__ */ BloomoraUI.h("div", { className: "loot" }, amt(1, w), " ", amt(2, s), " ", amt(0, a.h * 5), " ", amt(3, a.h * 10), " XP") : null, a.reports.length ? /* @__PURE__ */ BloomoraUI.h("div", { className: "detailReports" }, /* @__PURE__ */ BloomoraUI.h("h3", null, I("FileText", 16), " ", t("Riwayat laporan", "Report history"), " (", a.reports.length, ")"), reports(a)) : null, /* @__PURE__ */ BloomoraUI.h("div", { className: "detailActions" }, action, /* @__PURE__ */ BloomoraUI.h("div", { className: "detailFoot" }, leader() && a.s < 2 ? btn(
      "edit:" + a.id,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Pencil", 16), t("Edit tugas", "Edit task")),
      "more"
    ) : null, btn(
      "nav:1",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Columns3", 16), t("Lihat semua tugas", "All tasks")),
      "more"
    )))),
    "detailPanel"
  );
}
function reportForm(a) {
  if (!a || leader() && !missionIsland() || a.m !== p.active || ![1, 4].includes(a.s) || !here(a.site))
    return;
  if (a.core && !a.solved && !missionIsland()) return puzzle(a);
  const d = a.draft || (a.s === 4 && historyOf(a)?.m === a.m ? historyOf(a) : null);
  const editor = form(
    "report:" + a.id,
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("label", null, t("Hasil pengerjaan", "Work summary"), /* @__PURE__ */ BloomoraUI.h(
      "textarea",
      {
        required: true,
        rows: "4",
        name: "body",
        maxLength: "2400",
        placeholder: t(
          "Apa yang sudah kamu kerjakan?",
          "What did you complete?"
        ),
        defaultValue: missionIsland() ? esc(d?.body || demoFill("reportBody", a)) : a.core && a.solved && a.s !== 4 ? esc(recovery[a.part].proof) : ""
      }
    )), /* @__PURE__ */ BloomoraUI.h("label", null, t("Tautan hasil (opsional)", "Work link (optional)"), /* @__PURE__ */ BloomoraUI.h(
      "input",
      {
        type: "url",
        name: "link",
        defaultValue: esc(d?.link || demoFill("reportLink", a)),
        maxLength: "700",
        placeholder: "https://"
      }
    )), /* @__PURE__ */ BloomoraUI.h("label", null, t("Lampiran lokal (opsional)", "Local attachment (optional)"), /* @__PURE__ */ BloomoraUI.h(
      "input",
      {
        type: "file",
        name: "file",
        accept: "image/png,image/jpeg,image/webp,application/pdf"
      }
    ), /* @__PURE__ */ BloomoraUI.h("small", null, "PNG, JPG, WebP, PDF · 5 MB")), /* @__PURE__ */ BloomoraUI.h("small", { role: "alert", id: "fileError", className: "red" })),
    missionIsland() ? t("Lanjut ke permainan", "Play to submit") : t("Kirim ke ketua", "Send to lead"),
    btn("task:" + a.id, t("Batal", "Cancel"), "soft")
  );
  modal(
    t("Kirim laporan", "Submit report"),
    missionIsland() ? /* @__PURE__ */ BloomoraUI.h(
      BloomoraUI.Region,
      {
        name: "submitGame",
        editor: /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "sendStage" }, /* @__PURE__ */ BloomoraUI.h("b", null, "1 / 3"), " ", esc(a.title)), a.s === 4 ? jobHint(a) : /* @__PURE__ */ BloomoraUI.h("p", null, t("Hadiah setelah disetujui · ", "Reward after approval · "), rewardText(a.part), "."), /* @__PURE__ */ BloomoraUI.h("small", { className: "reviewerName" }, reviewLabel(a)), editor)
      }
    ) : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("p", null, esc(a.title), " · ", nameOf(a.site)), editor)
  );
}
async function submitWork(f, type, k, v, choice) {
  let a = p.tasks.find((a2) => a2.id === k);
  if (!a || !doc.open || !f.isConnected) return;
  const now = Date.now();
  if (!missionIsland() && a.core && !a.solved) return;
  if (type === "report") {
    if (leader() && !missionIsland() || a.m !== p.active || ![1, 4].includes(a.s) || !here(a.site))
      return;
    if (!v.body) {
      f.elements.body.setCustomValidity(
        t("Tulis hasil pekerjaan", "Describe the result")
      );
      return f.reportValidity();
    }
    if (v.link && !validLink(v.link)) {
      f.elements.link.setCustomValidity("http:// / https://");
      return f.reportValidity();
    }
    if (missionIsland()) {
      if (choice !== "dispatch") return prepareDelivery(f, a, v);
      if (!a.solved || dispatchOrder?.a !== a || dispatchOrder?.f !== f) return;
    }
    let r2 = {
      m: p.active,
      body: v.body,
      link: v.link,
      time: now
    };
    if (v.file?.name) {
      if (!["image/jpeg", "image/png", "image/webp", "application/pdf"].includes(
        v.file.type
      ) || v.file.size > 5242880 || !v.file.size) {
        $("#fileError").textContent = t(
          "Pilih gambar/PDF valid maksimal 5 MB.",
          "Choose a valid image/PDF up to 5 MB."
        );
        return;
      }
      r2.file = {
        id: uid() + uid(),
        name: v.file.name
      };
      let submit = f.querySelector(".green");
      submit.disabled = true;
      try {
        await attachment(r2.file.id, v.file);
      } catch {
        if (f.isConnected) {
          $("#fileError").textContent = t(
            "Gagal menyimpan. Coba file lebih kecil.",
            "Storage failed. Try a smaller file."
          );
          submit.disabled = false;
        }
        return;
      }
      if (!doc.open || !f.isConnected) return;
    }
    r2.time = Date.now();
    delete a.draft;
    a.reports.push(r2);
    a.s = 3;
    log(["mengirim laporan", "submitted a report"], a.title);
    render();
    detail(a);
    sound(1);
    return;
  }
  if (type !== "decision" || !canReview(a) || a.s !== 3 || !["approve", "revise"].includes(choice))
    return;
  const ok = choice === "approve";
  if (!ok && !v.feedback) {
    f.elements.feedback.setCustomValidity(
      t("Tuliskan bagian yang perlu diperbaiki", "Explain what needs changing")
    );
    return f.reportValidity();
  }
  let r = historyOf(a);
  if (!r || r.m !== a.m || r.m === p.active || r.reviewed) return;
  Object.assign(r, {
    reviewed: now,
    ok,
    feedback: v.feedback,
    reviewer: p.active
  });
  a.pause += Math.max(0, now - r.time);
  if (!ok) {
    a.s = 4;
    if (missionIsland()) a.solved = false;
    log(["meminta revisi", "requested changes"], a.title);
    render();
    if (missionIsland()) return revisionDialog(a);
    detail(a);
    return;
  }
  let [w, s] = gain(a);
  a.s = 2;
  a.paid = true;
  if (!missionIsland()) {
    p.wood += w;
    p.rock += s;
  }
  p.members[a.m].xp += a.h * 10;
  p.members[a.m].gold += a.h * 5;
  log(["menyetujui laporan", "approved report"], a.title);
  go(0);
  if (missionIsland() && !earned(a.part)) {
    World.burst(a.site);
    sound(3);
    build();
    toast(
      "+1 " + material(a.part) + " · +" + a.h * 5 + " " + t("koin", "coins")
    );
    return;
  }
  if (a.core) return startStory(false, a);
  if (readyToSail()) return completeTrip();
  World.burst(a.site);
  celebrate();
  sound(3);
  toast(
    t("Disetujui! +", "Approved! +") + w + t(" kayu · +", " wood · +") + s + t(" batu · Buka Galangan", " stone · Open Shipyard")
  );
}
function trackerDialog() {
  modal(
    t("Misi saya", "My quests"),
    viewList(
      p.tasks.filter((a) => a.m === p.active && a.s !== 2).map((a) => quest(a))
    ) || empty()
  );
}
function jobHint(a) {
  const r = historyOf(a);
  if (a.s === 2)
    return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "partInfo" }, shortReward(a), I("CircleCheck"), t("Terkumpul", "Collected")));
  if (a.s === 3)
    return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "partInfo" }, shortReward(a), /* @__PURE__ */ BloomoraUI.h("small", null, t("Menunggu persetujuan", "Pending review"))));
  if (a.s === 4)
    return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "repairNote" }, partPic(a.part), /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("b", null, t("Pembuatan tertunda", "Crafting on hold"), " ·", " ", component(a.part)), /* @__PURE__ */ BloomoraUI.h("p", null, esc(r?.feedback)), /* @__PURE__ */ BloomoraUI.h("small", null, t(
      "Perbaiki hasilmu, lalu kirim ulang untuk mendapatkan ",
      "Revise and resubmit to earn "
    ) + material(a.part).toLowerCase(), "."))));
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "jobBrief" }, partPic(a.part), /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("b", null, t("Selesaikan “", "Complete “"), esc(a.title), t("” agar kru mendapat ", "” to earn "), material(a.part).toLowerCase(), t(" untuk membuat ", " for the "), component(a.part).toLowerCase(), "."), /* @__PURE__ */ BloomoraUI.h("small", null, t(
    "Saat hasilmu siap, pilih Kirim hasil. Mainkan tantangan singkat lalu kirim laporan ke peninjau.",
    "Prepare your work, play a short game when submitting and wait for approval."
  )))));
}
function revisionDialog(a) {
  modal(
    t("Perlu perbaikan", "Changes needed"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, jobHint(a), /* @__PURE__ */ BloomoraUI.h("h3", null, esc(a.title)), btn(
      "playAs:" + a.id,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Pencil", 16), t("Perbaiki sebagai ", "Revise as "), esc(p.members[a.m].name)),
      "green wide"
    ), btn("nav:1", t("Daftar tugas", "Task list"), "more"))
  );
}
function Attachment({ file }) {
  const [opened, open] = BloomoraUI.useState(false);
  const [preview, setPreview] = BloomoraUI.useState(null);
  BloomoraUI.useEffect(() => {
    if (!opened) return;
    let alive = true, url;
    attachment(file.id).then((blob) => {
      if (!alive) return;
      if (!blob) throw Error();
      url = URL.createObjectURL(blob);
      setPreview({ url, image: blob.type.startsWith("image/") });
    }).catch(() => {
      if (alive) setPreview({ error: true });
    });
    return () => {
      alive = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [file.id, opened]);
  if (!opened)
    return /* @__PURE__ */ BloomoraUI.h("button", { type: "button", className: "soft wide", onClick: () => open(true) }, I("Paperclip", 16), file.name);
  if (!preview)
    return /* @__PURE__ */ BloomoraUI.h("small", { role: "status" }, t("Membuka lampiran…", "Opening attachment…"));
  if (preview.error)
    return /* @__PURE__ */ BloomoraUI.h("small", { role: "alert" }, t("Lampiran lokal tidak tersedia", "Local file unavailable"));
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("a", { href: preview.url, download: file.name, className: "source soft" }, t("Unduh lampiran", "Download attachment")), preview.image ? /* @__PURE__ */ BloomoraUI.h("img", { src: preview.url, alt: file.name, className: "proof" }) : /* @__PURE__ */ BloomoraUI.h("iframe", { src: preview.url, title: file.name, className: "proof pdf" }));
}
