// Generated from components/crew/inbox.jsx by npm run build.
function openLetter(who, from, room) {
  const r = roomById(room), u = sailor(who), sender = sailor(from);
  if (!u || !sender || !inboxOf(who).some((l) => l.from === from && l.room === room))
    return;
  hub.letter = {
    who,
    from,
    room
  };
  const question = r ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("b", null, esc(sender.name)), t(" mengundangmu ke kelompok ", " invited you to join "), /* @__PURE__ */ BloomoraUI.h("b", null, esc(r.name)), ".") : /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("b", null, esc(sender.name)), t(
    " ingin berteman denganmu. Setelah diterima, kalian bisa saling mengundang ke ruang kru.",
    " wants to be friends. Once accepted, you can invite each other to a crew room."
  ));
  modal(
    r ? t("Undangan ruang", "Room invitation") : t("Permintaan pertemanan", "Friend request"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "friendHub letter" }, playerLine(
      u,
      t("Profil penerima · #", "Recipient · #") + u.code,
      "",
      "pilot"
    ), /* @__PURE__ */ BloomoraUI.h("div", { className: "facePair" }, ava(sender, 63), r ? sailIcon(35) : I("UserPlus", 26), ava(u, 63)), /* @__PURE__ */ BloomoraUI.h("p", null, question), /* @__PURE__ */ BloomoraUI.h("div", { className: "replyRow" }, sb("decline", t("Tolak", "Decline")), sb(
      "accept",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Check", 18), r ? t("Gabung ruang", "Join room") : t("Terima", "Accept")),
      "green mini"
    )), /* @__PURE__ */ BloomoraUI.h("small", null, who !== hub.user ? t("Setelah menjawab, kembali ke ", "After replying, return to ") + esc(sailor(hub.user).name) + "." : localCopy()))),
    "invitePanel"
  );
}
function replyLetter(accept) {
  if (!hub.letter) return;
  const { who, from, room } = hub.letter, r = roomById(room);
  const guest = who !== hub.user, other = sailor(guest ? who : from);
  const ok = room ? answerInvite(who, r, accept) : answerFriend(who, from, accept);
  if (!ok)
    return drawHub(t("Permintaan sudah berubah.", "This request changed."));
  const msg = accept ? r ? guest ? other.name + t(" bergabung!", " joined!") : t("Kamu bergabung ke ", "You joined ") + r.name : t("Kamu dan ", "You and ") + other.name + t(" sudah berteman!", " are now friends!") : r ? t("Undangan ditolak.", "Invitation declined.") : t("Permintaan ditolak.", "Request declined.");
  if (accept) sound(3);
  if (!portOpen && r && r === hub.activeRoom && accept) {
    go(2);
    return toast(msg);
  }
  hub.term = "";
  hub.tab = guest ? r ? "room" : accept ? "friends" : "find" : inboxOf(hub.user).length ? "mail" : "friends";
  if (!guest && r && accept && portOpen) {
    hub.tab = "mail";
    if (r.sailing) {
      const v = shipFor(r);
      v.active = v.members.findIndex((m) => m.playerId === who);
      return embark(db.projects.indexOf(v));
    }
  }
  drawHub(msg);
}
