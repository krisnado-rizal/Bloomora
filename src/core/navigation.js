// Generated from components/core/navigation.jsx by npm run build.
function go(i) {
  panorama = null;
  closeModal();
  page = i;
  ledgerFilter = "all";
  ledgerView = "list";
  placing = null;
  preview = null;
  future = 0;
  who = -1;
  query = "";
  filter = 0;
  render();
  main.scrollTop = 0;
  if (page)
    main.querySelector("h1")?.focus({
      preventScroll: true
    });
  else
    $("#land").focus({
      preventScroll: true
    });
}
function projects() {
  modal(
    t("Kelompok", "Crews"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, viewList(
      db.projects.map(
        (a, i) => btn(
          "switch:" + i,
          /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("TreePalm"), esc(a.name), db.idx === i ? I("Check") : ""),
          "pick"
        )
      )
    ), btn(
      "newProject",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Plus"), t("Buat kelompok baru", "New crew")),
      "green wide"
    ), leader() ? btn(
      "rename",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Pencil", 16), t("Edit kelompok aktif", "Edit crew")),
      "more"
    ) : "")
  );
}
function editProject(edit) {
  if (!edit) return openPort();
  modal(
    t("Edit kelompok", "Edit crew"),
    form(
      "rename",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, field("name", t("Nama kelompok", "Crew name"), p.name), field("isle", t("Nama pulau", "Island name"), p.isle, "text", 18))
    )
  );
}
