// Generated from components/team/members.jsx by npm run build.
const load = (m) => p.tasks.reduce(
  (v, a) => v + (a.m === m && ![2, 3].includes(a.s) ? a.h : 0),
  0
);
function memberRow(m, i, full = false) {
  let h = load(i), ratio = h / m.cap;
  return btn(
    "member:" + i,
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, ava(m, 42), /* @__PURE__ */ BloomoraUI.h("div", { className: "fill" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, /* @__PURE__ */ BloomoraUI.h("strong", null, esc(m.name), " ", i === p.lead ? I("Crown", 16) : "", " ", i === p.active ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("small", null, t("(Kamu)", "(You)"))) : ""), /* @__PURE__ */ BloomoraUI.h("span", { className: ratio > 1 ? "red" : "" }, h, "/", m.cap, " ", t("jam", "h"))), progress(
      100 * ratio,
      ratio > 1 ? "danger" : ratio > 0.75 ? "amber" : "tone" + i % 4
    ), full ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("small", null, p.tasks.filter((a) => a.m === i && a.s === 2).length, " ", t("misi selesai", "quests completed"), " · ", m.xp, " XP ·", " ", ratio > 1 ? t("Beban berlebih", "Overloaded") : t("Dalam kapasitas", "Within capacity"))) : ""), full ? I("Pencil", 16) : ""),
    "member"
  );
}
function balance() {
  const n = p.members.filter((m, i) => load(i) > m.cap).length;
  return btn(
    "balance",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I(n ? "TriangleAlert" : "CircleCheck", 17), n ? n + t(
      " anggota kelebihan beban",
      " overloaded member" + (n > 1 ? "s" : "")
    ) : t("Beban tim seimbang", "Workload balanced"), I("ChevronRight", 15)),
    "balance " + (n ? "warn" : "")
  );
}
function CrewRoster() {
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "grid" }, /* @__PURE__ */ BloomoraUI.h("section", null, /* @__PURE__ */ BloomoraUI.h("h2", null, I("ChartNoAxesColumn"), t("Kapasitas per proyek", "Project capacity")), /* @__PURE__ */ BloomoraUI.h("p", null, t(
    "Estimasi jam misi aktif dibandingkan dengan jam tersedia. Pilih anggota untuk mengubah kapasitas atau avatar.",
    "Estimated hours for open quests compared with available hours. Select a member to edit capacity or avatar."
  )), viewList(p.members.map((m, i) => memberRow(m, i, true))), balance()), /* @__PURE__ */ BloomoraUI.h("section", null, /* @__PURE__ */ BloomoraUI.h("h2", null, I("Trophy"), t("Pencapaian", "Achievements")), badges(), " ", btn(
    "profile",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, t("Ganti peran", "Switch role"), I("ArrowRight")),
    "soft wide"
  ))));
}
function badges() {
  return viewList(
    [
      [7, t("Tunas pertama", "First sprout"), done, 1],
      [
        4,
        t("Kru kompak", "United crew"),
        p.members.filter(
          (m, i) => i !== p.lead && p.tasks.some((a) => a.m === i && a.s === 2)
        ).length,
        Math.max(1, p.members.length - 1)
      ],
      missionIsland() ? [5, t("Kapal lengkap", "Ship ready"), cargo(), sections()] : [5, t("Pulau sempurna", "Perfect island"), percent, 100]
    ].map(([i, s, v, n]) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "badge " + (v < n ? "locked" : "") }, prop(i, 64), /* @__PURE__ */ BloomoraUI.h("div", { className: "fill" }, /* @__PURE__ */ BloomoraUI.h("strong", null, s), /* @__PURE__ */ BloomoraUI.h("small", null, [
      t("Misi selesai", "Completed quests"),
      t("Kontributor", "Contributors"),
      missionIsland() ? t("Bagian kapal", "Ship parts") : t("Progres (%)", "Progress (%)")
    ][[7, 4, 5].indexOf(i)], " ", "· ", v, "/", n)), I(v < n ? "Lock" : "CircleCheck"))))
  );
}
function profile() {
  modal(
    t("Ganti peran", "Switch role"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "identity" }, ava(me, 62), /* @__PURE__ */ BloomoraUI.h("div", { className: "fill" }, /* @__PURE__ */ BloomoraUI.h("h2", null, esc(me.name)), /* @__PURE__ */ BloomoraUI.h("b", null, "Lv. ", 1 + Math.floor(me.xp / 100), " · ", me.xp, " XP"), missionIsland() ? "" : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, " ", "· ", coin, " ", me.gold)), icon("member:" + p.active, "Pencil", t("Edit profil", "Edit profile"))), /* @__PURE__ */ BloomoraUI.h("p", null, t(
      "Simulasi di satu browser. Pilih pelaksana untuk bermain atau peninjau untuk memeriksa laporan.",
      "Single-browser demo. Choose the assignee to play or the reviewer to check reports."
    )), viewList(
      p.members.map(
        (a, i) => btn(
          "person:" + i,
          /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, ava(a), esc(a.name), " ", /* @__PURE__ */ BloomoraUI.h("small", null, role(i)), p.active === i ? I("Check") : ""),
          "pick"
        )
      )
    ), leader() ? btn(
      "member:new",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("UserPlus"), t("Undang teman", "Invite friends")),
      "soft wide"
    ) : "", btn(
      "projects",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Flag"), t("Ganti atau buat kelompok", "Switch or create crew")),
      "more"
    ))
  );
}
function editMember(k) {
  if (!leader() && +k !== p.active) return profile();
  let m = p.members[k] || person("", p.members.length % 9);
  chosen = m.av;
  modal(
    k === "new" ? t("Undang teman", "Invite friends") : t("Edit anggota", "Edit member"),
    form(
      "member:" + k,
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, field("name", t("Nama", "Name"), m.name, "text", 18), field(
        "cap",
        t("Kapasitas proyek (jam)", "Project capacity (hours)"),
        m.cap,
        "number"
      ), /* @__PURE__ */ BloomoraUI.h("b", null, "Avatar"), /* @__PURE__ */ BloomoraUI.h("div", { className: "avatars" }, viewList(
        Array.from(
          {
            length: 9
          },
          (_, i) => btn(
            "avatar:" + i,
            sprite(i, 60),
            i === chosen ? "chosen" : "",
            "Avatar " + (i + 1)
          )
        )
      )))
    )
  );
}
function balanceDialog() {
  let rec = [];
  p.members.forEach((m, i) => {
    const excess = load(i) - m.cap;
    if (excess <= 0) return;
    let arr = [];
    p.tasks.filter((a) => a.m === i && a.s < 2).forEach(
      (a) => p.members.forEach((b, j) => {
        if (j !== p.lead && load(j) + a.h <= b.cap)
          arr.push({
            a,
            j,
            score: Math.max(0, excess - a.h) * 1e4 + a.s * 1e3 + (load(j) + a.h) / b.cap
          });
      })
    );
    let best = arr.sort((a, b) => a.score - b.score)[0];
    rec.push(
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, esc(m.name), " · +", excess, " ", t("jam", "hours")), best ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("p", null, esc(best.a.title), " · ", best.a.h, " ", t("jam", "hours")), /* @__PURE__ */ BloomoraUI.h("p", null, esc(m.name), " ", load(i), " → ", load(i) - best.a.h, " ·", " ", esc(p.members[best.j].name), " ", load(best.j), " →", " ", load(best.j) + best.a.h), leader() ? btn(
        "move:" + best.a.id + ":" + best.j,
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("ArrowRightLeft", 17), t("Alihkan ke ", "Assign to "), esc(p.members[best.j].name)),
        "green wide"
      ) : btn(
        "person:" + p.lead,
        t("Beralih ke ketua", "Switch to lead"),
        "soft wide"
      )) : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("p", null, t(
        "Tidak cukup kapasitas. Pecah misi atau tambah anggota.",
        "Insufficient capacity. Split quests or add a member."
      ))))
    );
  });
  modal(
    t("Pembagian beban", "Workload balance"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("p", null, t(
      "Saran mengutamakan pengurangan kelebihan jam, misi yang belum dimulai, dan anggota dengan kapasitas tersisa.",
      "Suggestions prioritize reducing excess hours, unstarted quests and teammates with spare capacity."
    )), viewList(rec) || empty(
      t("Semua anggota dalam kapasitas", "Everyone is within capacity")
    ), btn("nav:2", t("Lihat tim", "View team"), "more"))
  );
}
