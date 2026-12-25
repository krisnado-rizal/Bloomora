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
  syncDemoGuide();
}
function closeModal() {
  disposeVoice();
  doc.close();
  game = null;
  syncDemoGuide();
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
function DemoCoach() {
  const info = typeof currentDemoStep === "function" ? currentDemoStep() : null;
  if (!info) return null;
  if (demoGuide.minimized)
    return /* @__PURE__ */ BloomoraUI.h("div", { className: "demoCoach mini", role: "region", "aria-label": t("Panduan demo", "Demo guide") }, btn(
      "demoGuide:toggle",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Play", 14), /* @__PURE__ */ BloomoraUI.h("b", null, t("Panduan Demo", "Demo Guide"), " · ", info.step, "/", info.total)),
      "demoPill"
    ), icon("demoGuide:stop", "X", t("Keluar mode demo", "Exit demo mode"), "demoClose"));
  const pct = Math.round(info.step / info.total * 100);
  return /* @__PURE__ */ BloomoraUI.h("div", { className: "demoCoach", role: "region", "aria-label": t("Panduan demo", "Demo guide") }, /* @__PURE__ */ BloomoraUI.h("div", { className: "demoCoachTop" }, /* @__PURE__ */ BloomoraUI.h("span", { className: "demoTag" }, I("Play", 13), t("Mode Demo", "Demo Mode"), " · ", info.step, "/", info.total), /* @__PURE__ */ BloomoraUI.h("div", { className: "demoBtns" }, icon("demoGuide:toggle", "Minus", t("Perkecil panduan", "Minimize guide"), "demoClose"), icon("demoGuide:stop", "X", t("Keluar mode demo", "Exit demo mode"), "demoClose"))), progress(pct, "demoBar"), /* @__PURE__ */ BloomoraUI.h("b", null, info.title), /* @__PURE__ */ BloomoraUI.h("p", null, info.hint), portOpen ? /* @__PURE__ */ BloomoraUI.h("div", { className: "demoFoot" }, btn(
    "demoGuide:skip",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("ArrowRight", 14), t("Lompat ke pulau siap pakai", "Jump to ready island")),
    "demoSkip"
  )) : null);
}
function syncDemoGuide() {
  if (typeof BloomoraUI?.demoCoach !== "function") return;
  if (typeof demoGuide === "undefined" || !demoGuide.active) {
    BloomoraUI.demoCoach(null);
    return;
  }
  const parent = doc?.open ? doc : $("#app") || document.body;
  const node = BloomoraUI.demoCoach(/* @__PURE__ */ BloomoraUI.h(DemoCoach, null), parent);
  if (node?.showPopover) {
    try {
      if (node.matches(":popover-open")) node.hidePopover();
      node.showPopover();
    } catch {
    }
  }
}
function FilterSelect({ id, iconName, value, options: items, label, onSelect }) {
  const [open, setOpen] = BloomoraUI.useState(false);
  const current = items.find(([v]) => String(v) === String(value)) || items[0] || ["", ""];
  BloomoraUI.useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.type === "keydown" && e.key !== "Escape") return;
      if (e.type === "pointerdown" && e.target.closest?.('[data-dd="' + id + '"]'))
        return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    window.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", close);
    };
  }, [open, id]);
  return /* @__PURE__ */ BloomoraUI.h("div", { className: "ddWrap" + (open ? " isOpen" : ""), "data-dd": id }, /* @__PURE__ */ BloomoraUI.h(
    "button",
    {
      type: "button",
      id,
      className: "ddTrigger",
      "aria-haspopup": "listbox",
      "aria-expanded": open,
      "aria-label": label,
      onClick: () => setOpen(!open)
    },
    iconName ? /* @__PURE__ */ BloomoraUI.h("span", { className: "ddLead" }, I(iconName, 16)) : null,
    /* @__PURE__ */ BloomoraUI.h("span", { className: "ddLabel" }, current[1]),
    /* @__PURE__ */ BloomoraUI.h("span", { className: "ddCaret" }, I("ChevronDown", 16))
  ), open ? /* @__PURE__ */ BloomoraUI.h("div", { className: "ddMenu", role: "listbox", "aria-label": label }, items.map(([v, text, dot]) => {
    const selected = String(v) === String(value);
    return /* @__PURE__ */ BloomoraUI.h(
      "button",
      {
        key: String(v),
        type: "button",
        role: "option",
        "aria-selected": selected,
        className: "ddOption" + (selected ? " selected" : ""),
        onClick: () => {
          setOpen(false);
          onSelect(v);
        }
      },
      dot ? /* @__PURE__ */ BloomoraUI.h("i", { className: "ddDot " + dot, "aria-hidden": "true" }) : null,
      /* @__PURE__ */ BloomoraUI.h("span", { className: "ddOptText" }, text),
      selected ? /* @__PURE__ */ BloomoraUI.h("span", { className: "ddCheck" }, I("Check", 15)) : null
    );
  })) : null);
}
