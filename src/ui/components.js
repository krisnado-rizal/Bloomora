// Generated from components/ui/components.jsx by npm run build.
const $ = (s) => document.querySelector(s), doc = $("dialog"), main = $("main");
const amt = (i, n) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, art(i, 23), " ", n);
const viewList = (rows) => rows.length ? BloomoraUI.list(rows) : null;
const esc = (x) => String(tr(x) ?? "");
const I = (name, n = 20) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
  "svg",
  {
    width: n,
    height: n,
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    fill: "none",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  },
  icons[name]
));
const sprite = (i, size = 42, kind = "av") => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
  "i",
  {
    className: "sprite " + kind,
    style: {
      width: size + "px",
      backgroundPosition: i % 3 * 50 + "% " + Math.floor(i / 3) * 50 + "%"
    }
  }
));
const prop = (i, n) => sprite(i, n, "props");
const ava = (m, size = 36) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h(
  "span",
  {
    title: esc(m.name),
    className: "avatar a" + m.av,
    style: {
      width: size + "px"
    }
  },
  sprite(m.av, size * 0.96)
));
const coin = /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("i", { className: "coin" }));
const btn = (act, txt, cls = "", title = "") => /* @__PURE__ */ BloomoraUI.h(
  "button",
  {
    type: "button",
    className: cls,
    "data-do": act,
    "aria-label": title || void 0,
    title: title || void 0
  },
  txt
);
const icon = (act, name, title, cls = "icon") => btn(act, I(name), cls, title);
const progress = (x, cls = "") => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "bar " + cls }, /* @__PURE__ */ BloomoraUI.h(
  "i",
  {
    style: {
      width: Math.min(100, x) + "%"
    }
  }
)));
function toast(txt) {
  BloomoraUI.toastMessage(txt);
}
function projectButton() {
  return btn(
    "projects",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Flag", 16), /* @__PURE__ */ BloomoraUI.h("span", null, esc(p.name)), I("ChevronDown", 16)),
    "project"
  );
}
function empty(msg = t("Belum ada misi di sini", "No quests here yet")) {
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "empty" }, I("Leaf"), msg));
}
function options(values, selected) {
  return viewList(
    values.map((x, i) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("option", { value: i }, esc(x))))
  );
}
function modal(title, content, cls = "") {
  disposeVoice();
  game = null;
  clearWarning();
  doc.className = cls;
  BloomoraUI.show(
    "dialog",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "sectionTitle" }, /* @__PURE__ */ BloomoraUI.h("h2", { id: "dialog-title" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "heading" }, title)), icon("close", "X", t("Tutup", "Close"))), content)
  );
  if (!doc.open) doc.showModal();
  else doc.querySelector("button")?.focus();
  doc.scrollTop = 0;
}
function closeModal() {
  disposeVoice();
  doc.close();
  game = null;
}
function field(name, label, value = "", type = "text", limit = 36) {
  return /* @__PURE__ */ BloomoraUI.h("label", null, label, /* @__PURE__ */ BloomoraUI.h(
    "input",
    {
      name,
      type,
      min: type === "number" ? 1 : void 0,
      max: type === "number" ? 999 : void 0,
      maxLength: type === "text" ? limit : void 0,
      pattern: type === "text" ? ".*\\S.*" : void 0,
      required: true,
      defaultValue: esc(value)
    }
  ));
}
function select(name, label, values, v) {
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("label", null, label, /* @__PURE__ */ BloomoraUI.h("select", { name, defaultValue: v }, options(values, v))));
}
function form(action, html, saveText = t("Simpan", "Save"), extra = "") {
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("form", { "data-form": action }, html, /* @__PURE__ */ BloomoraUI.h("div", { className: "actions" }, extra, /* @__PURE__ */ BloomoraUI.h("button", { className: "green" }, I("Check", 18), saveText))));
}
function celebrate() {
  BloomoraUI.confetti();
}
