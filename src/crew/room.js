// Generated from components/crew/room.jsx by npm run build.
function CrewRoom() {
  const r = hubRoom(), v = shipFor(r), joined = joinedCrew(r);
  if (!r && !hub.roomName && demoGuide?.active) hub.roomName = demoFill("room");
  const all = palsOf(hub.user).filter((u) => !onboard(v, u));
  const waiting = all.filter((u) => waitingFor(r, u.id));
  const ready = all.filter((u) => !guestIn(r, u.id));
  const nameField = r ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "roomTitle" }, I("Flag", 18), /* @__PURE__ */ BloomoraUI.h("strong", null, esc(r.name)), !v ? sb("reset", t("Bubarkan", "Disband"), "subNav") : "")) : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("form", { "data-form": "social:name" }, /* @__PURE__ */ BloomoraUI.h("label", null, t("Nama kelompok", "Crew name"), /* @__PURE__ */ BloomoraUI.h(
    "input",
    {
      id: "roomName",
      name: "roomName",
      maxLength: "36",
      defaultValue: esc(hub.roomName),
      required: true,
      placeholder: t("Misalnya, Ombak Timur", "For example, East Wind")
    }
  ))));
  const readyCards = viewList(
    ready.map(
      (u) => playerLine(
        u,
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("CheckCheck", 15), t("Berteman", "Friends")),
        sb(
          "invite:" + u.id,
          /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Send", 15), t("Undang", "Invite")),
          "green mini",
          t("Undang ", "Invite ") + u.name
        )
      )
    )
  );
  const guests = viewList(
    joined.map(
      (u) => playerLine(
        u,
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("CircleCheck", 15), t("Bergabung", "Joined")),
        icon(
          "social:kick:" + u.id,
          "X",
          t("Keluarkan ", "Remove ") + u.name,
          "socialDots"
        ),
        "isPal"
      )
    )
  );
  const heading = /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "sfSpread" }, /* @__PURE__ */ BloomoraUI.h("b", null, t("Teman di ruang", "Friends in room") + " · " + (v ? v.members.length - 1 : joined.length)), sb(
    "find",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("UserPlus", 15), t("Cari teman", "Find friends")),
    "subNav"
  )));
  const rows = /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, viewList(waiting.map((u) => pendingCard(u, true))), readyCards, guests);
  let note = "";
  if (waiting.length)
    note = t(
      "Buka profil penerima untuk menjawab undangan.",
      "Open the recipient’s profile to answer the invite."
    );
  else if (!all.length)
    note = t(
      "Cari teman baru untuk mengundang lebih banyak pemain.",
      "Find new friends to invite more players."
    );
  else if (!joined.length)
    note = t(
      "Undang teman yang sudah menerima permintaanmu.",
      "Invite friends who accepted your request."
    );
  if (v && !waiting.length && all.length)
    note = t(
      "Anggota baru dapat menambah kebutuhan perbaikan.",
      "New members may increase repair needs."
    );
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, nameField, heading, note ? caption(note) : "", portList(rows), !v && joined.length ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "roomPlan", role: "status" }, crewPreview(joined.length)), sb(
    "launch",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(23), t("Mulai petualangan", "Start adventure")),
    "castOff"
  )) : "", !v && !joined.length ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "readyHint" }, I("Lock", 15), t(
    "Berangkat setelah 1 teman bergabung.",
    "Set sail after one friend joins."
  ))) : "", sb(
    "friends",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Users", 16), t("Daftar teman", "Friend list")),
    "subNav"
  ));
}
