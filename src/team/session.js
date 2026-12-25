// Generated from components/team/session.jsx by npm run build.
let voiceSession = null;
function disposeVoice() {
  const s = voiceSession;
  if (!s) return;
  voiceSession = null;
  s.viewport?.removeEventListener("resize", s.resize);
  s.viewport?.removeEventListener("scroll", s.resize);
  doc.style.removeProperty("--call-height");
  doc.style.removeProperty("--call-offset");
  doc.removeAttribute("data-small-view");
  s.channel?.dispose();
  try {
    s.view?.unmount();
  } catch (error) {
    console.warn(error);
  }
  syncAudio();
}
function leaveVoice() {
  if (!voiceGuestKey) return closeModal();
  if (!voiceSession) return window.close();
  guestEnded();
}
function guestEnded() {
  disposeVoice();
  modal(
    t("Sesi selesai", "Session closed"),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, empty(
      t(
        "Kamu bisa menutup tab ini. Untuk masuk lagi, buka tab baru dari ruang utama.",
        "You can close this tab. To rejoin, open a new tab from the main room."
      )
    ), btn("close", t("Tutup tab", "Close tab"), "green wide"))
  );
}
function guestVoice() {
  document.body.className = "voiceGuest";
  document.title = "Bloomora · " + t("Ruang suara", "Voice room");
  room({}, voiceGuestKey);
}
function room(meeting, guest = "") {
  const waiting = t("Menghubungkan ke kru…", "Connecting to crew…");
  modal(
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Radio", 24), t("Ruang suara", "Voice room")),
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { id: "voiceMount" }, /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Region, { name: "voice" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "callWait", role: "status" }, waiting)))),
    "voiceRoom"
  );
  const s = {
    meeting,
    project: guest ? {} : p,
    guest,
    note: "",
    viewport: window.visualViewport,
    leave: leaveVoice,
    history: () => councilAction("meetHistory"),
    finish: (decision) => {
      if (!guest)
        councilSubmit("finish", meeting.id, {
          decision
        });
    },
    switchTo: (seat) => switchSpeaker(s, seat),
    resize() {
      if (!s.viewport) return;
      doc.toggleAttribute("data-small-view", s.viewport.height < 545);
      doc.style.setProperty("--call-height", s.viewport.height + "px");
      doc.style.setProperty("--call-offset", s.viewport.offsetTop + "px");
    }
  };
  function refresh() {
    if (s === voiceSession && s.channel) s.view?.update();
  }
  voiceSession = s;
  syncAudio();
  s.resize();
  s.viewport?.addEventListener("resize", s.resize);
  s.viewport?.addEventListener("scroll", s.resize);
  try {
    s.channel = startCrewChannel({
      meeting,
      project: s.project,
      guest,
      refresh,
      closed: guestEnded,
      notice: (msg) => {
        s.note = msg;
        refresh();
      }
    });
  } catch (error) {
    console.warn(error);
    disposeVoice();
    return modal(
      t("Ruang suara", "Voice room"),
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, empty(
        t(
          "Koneksi belum siap. Buka ulang ruang dari pulau.",
          "Connection failed. Reopen the room from the island."
        )
      ), btn("close", t("Kembali", "Back"), "soft wide"))
    );
  }
  s.view = BloomoraUI.voice(s);
  refresh();
}
function switchSpeaker(s, seat) {
  if (voiceSession !== s || s.guest || !p.members[seat] || s.channel.members.some((u) => u.seat === seat))
    return;
  s.channel.mesh.mute();
  s.note = "";
  p.active = seat;
  markAttendance(s.meeting, seat);
  save();
  render();
  s.channel.broadcast();
}
