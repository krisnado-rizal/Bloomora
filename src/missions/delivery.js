// Generated from components/missions/delivery.jsx by npm run build.
let dispatchOrder;
function saveDraft(f) {
  const a = p.tasks.find((v) => v.id === f.dataset.form.split(":")[1]);
  if (a && a.m === p.active && unresolved(a)) {
    a.draft = {
      body: f.elements.body.value,
      link: f.elements.link.value
    };
    save();
  }
}
function prepareDelivery(f, a, v) {
  const file = v.file;
  if (file?.name && (!["image/jpeg", "image/png", "image/webp", "application/pdf"].includes(
    file.type
  ) || !file.size || file.size > 5242880)) {
    $("#fileError").textContent = t(
      "Pilih gambar/PDF valid maksimal 5 MB.",
      "Choose a valid image/PDF up to 5 MB."
    );
    return;
  }
  saveDraft(f);
  a.solved = false;
  dispatchOrder = {
    f,
    a,
    v,
    owner: p,
    role: p.active
  };
  puzzle(a);
}
function gameStage(a, content) {
  BloomoraUI.show(
    "heading",
    t("Siapkan ", "Prepare ") + material(a.part).toLowerCase()
  );
  const div = $("#submitGame");
  BloomoraUI.show(
    "submitGame",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "sendStage" }, /* @__PURE__ */ BloomoraUI.h("b", null, "2 / 3"), " ", esc(a.title)), content, btn("backDraft", t("Kembali ke laporan", "Back to report"), "more"))
  );
  doc.scrollTop = 0;
  div.querySelector("button")?.focus();
}
function confirmStage(a) {
  if (!dispatchOrder || dispatchOrder.a !== a || !dispatchOrder.f.isConnected || !doc.open)
    return;
  const { v } = dispatchOrder;
  const stage = $("#submitGame");
  BloomoraUI.show(
    "submitGame",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "sendStage" }, /* @__PURE__ */ BloomoraUI.h("b", null, "3 / 3"), " ", esc(a.title)), /* @__PURE__ */ BloomoraUI.h("div", { className: "jobBrief" }, partPic(a.part), /* @__PURE__ */ BloomoraUI.h("div", null, /* @__PURE__ */ BloomoraUI.h("b", null, material(a.part), " ", t("siap diperiksa", "ready for review")), /* @__PURE__ */ BloomoraUI.h("small", null, t(
      "Bahan masuk ke galangan setelah laporan disetujui.",
      "Your material enters the shipyard after approval."
    )))), /* @__PURE__ */ BloomoraUI.h("p", { className: "reportPreview" }, esc(v.body)), v.link ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("small", null, esc(v.link))) : "", v.file?.name ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("small", null, esc(v.file.name))) : "", btn(
      "deliver",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Send", 17), t("Kirim ke ", "Send to "), reviewerName(a)),
      "green wide"
    ), btn("backDraft", t("Edit laporan", "Edit report"), "more"))
  );
  BloomoraUI.show("heading", t("Periksa laporan", "Check report"));
  doc.scrollTop = 0;
  stage.querySelector("button").focus();
}
function backDraft() {
  if (!dispatchOrder?.f.isConnected) return;
  const { a, f } = dispatchOrder;
  dispatchOrder = null;
  a.solved = false;
  BloomoraUI.show("submitGame", "");
  BloomoraUI.show("heading", t("Kirim laporan", "Submit report"));
  f.elements.body.focus();
}
async function deliver() {
  if (!dispatchOrder || dispatchOrder.busy) return;
  const d = dispatchOrder;
  if (!d.f.isConnected || !d.a.solved || d.role !== p.active || d.owner !== p)
    return;
  d.busy = true;
  for (const button of $("#submitGame").querySelectorAll("button"))
    button.disabled = true;
  await submitWork(d.f, "report", d.a.id, d.v, "dispatch");
  if (d.a.s !== 3 && d.f.isConnected) backDraft();
  if (dispatchOrder === d) dispatchOrder = null;
}
