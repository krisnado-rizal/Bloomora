// Generated from components/ui/settings.jsx by npm run build.
function settings() {
  modal(
    t("Pengaturan", "Settings"),
    viewList(
      [
        ["story:menu", "Compass", t("Ekspedisi", "Expedition")],
        ["projects", "Flag", t("Kelompok", "Crews")],
        ["newProject", "House", t("Ke pelabuhan", "Back to harbour")],
        ["language", "Globe", t("Switch to English", "Ganti ke Indonesia")],
        ["nav:3", "History", t("Ringkasan & aktivitas", "Overview & activity")],
        ["alerts", "Bell", t("Pengingat", "Reminders")],
        ["impact", "Clock3", t("Simulasi tenggat", "Deadline preview")],
        ["guide", "CircleHelp", t("Panduan", "Guide")],
        [
          "eco",
          "Settings2",
          t("Mode ringan", "Lite mode") + " · " + (db.eco ? "ON" : "OFF")
        ],
        [
          "score",
          db.noMusic ? "VolumeX" : "Volume2",
          t("Musik latar", "Music") + " · " + (db.noMusic ? "OFF" : "ON")
        ],
        [
          "audio",
          db.mute ? "VolumeX" : "Volume2",
          t("Audio game", "Game audio") + " · " + (db.mute ? "OFF" : "ON")
        ]
      ].map(
        ([a, i, l]) => btn(
          a,
          /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I(i), l),
          "pick"
        )
      )
    )
  );
}
function guide() {
  if (missionIsland())
    return modal(
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(24), t("Cara bermain", "How to play")),
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("ol", { className: "howTo" }, viewList(
        [
          t(
            "Ketua memilih Bagi tugas, pekerjaan, tenggat, dan bahan kapal. Ketua boleh ikut mengerjakan tugas jika menunjuk anggota lain sebagai peninjau.",
            "The lead assigns work, deadlines and materials. Leads can take a task if they select another member to review it."
          ),
          t(
            "Buka Tugas, pilih Main sebagai. Karaktermu akan berjalan ke lokasi. Kerjakan tugas di luar permainan, lalu buka Kirim hasil.",
            "Open Tasks and choose Play as to walk to your station. Do the work outside the game and choose Submit work."
          ),
          t(
            "Tuliskan hasilnya, lalu mainkan tantangan untuk menyiapkan bahan. Periksa laporan dan kirim ke peninjau.",
            "Write a report, prepare the material in a mini-game and send it for review."
          ),
          t(
            "Beralih ke peninjau yang tertera. Jika diminta revisi, perbaiki dan kirim ulang. Bahan diterima setelah laporan disetujui.",
            "Switch to the designated reviewer. If changes are needed, revise and resubmit. Approval earns the material."
          ),
          t(
            "Galangan menampilkan kemajuan kapal. Setelah semua tugas disetujui, pasang bagian yang rusak untuk pulang.",
            "The Shipyard shows your progress. After all jobs are approved, fit the damaged parts to head home."
          ),
          t(
            "Ketuk lonceng untuk tenggat terdekat. Pengingat muncul dalam satu jam terakhir selama permainan terbuka. Penilaian menjeda waktu.",
            "Tap the bell for deadlines. Reminders appear in the last hour while the game is open. Review time is paused."
          ),
          t(
            "Ketuk lokasi, gunakan WASD atau panah untuk berjalan, E untuk interaksi, M untuk tugas. Klik foto untuk ganti peran. Pilih Suara untuk chat dan bicara dengan kru. Mikrofon awalnya mati.",
            "Tap a site, use WASD or arrows to move, E to interact and M for tasks. Use your portrait to switch roles. Select Voice to chat and talk with the crew. Your mic starts off."
          )
        ].map((s) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("li", null, s)))
      )), btn("nav:1", t("Daftar tugas", "Task list"), "green wide"), location.hostname.endsWith(".chatgpt.site") ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("a", { className: "source soft", href: "Bloomora.zip", download: "" }, t("Unduh kode sumber", "Download source code"))) : "")
    );
  modal(
    "Bloomora",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Cara bermain", "How to play")), /* @__PURE__ */ BloomoraUI.h("p", null, t(
      "Ketua membagi tiga misi di Galangan. Pilih tugas, lalu Main sebagai anggota. Berjalan ke lokasi, selesaikan tantangannya, dan kirim laporan.",
      "Assign three quests in the Shipyard. Choose a job and play as its assignee. Walk to the site, complete the challenge and submit a report."
    )), /* @__PURE__ */ BloomoraUI.h("p", null, t(
      "Beralih ke ketua lewat laporan untuk menyetujui atau meminta revisi. Persetujuan membuka komponen. Setelah semua misi selesai, ketuk tiga palu di kapal untuk pulang.",
      "Switch to the lead to approve or request changes. Approval unlocks each part. With all quests complete, tap the three hammers to sail home."
    )), /* @__PURE__ */ BloomoraUI.h("p", null, t(
      "Ruang suara bisa dibuka di Api Unggun atau Balai Kru. Gunakan menu Misi untuk menambah pekerjaan. Misi terlambat merusak area hingga disetujui. Waktu berhenti saat laporan ditinjau.",
      "Open a voice room at the campfire or Crew Hall. Add work in Quests. Overdue tasks damage sites until approved. The timer pauses during review."
    )), /* @__PURE__ */ BloomoraUI.h("p", null, t(
      "Gerak dengan ketukan, WASD, panah atau joystick. E untuk interaksi. Q dan R untuk kamera. Ketuk avatar untuk ganti peran dan nama pulau untuk ganti kelompok. Data tersimpan di browser ini.",
      "Tap to walk or use WASD, arrows or the joystick. E interacts. Q and R rotate the camera. Select a portrait for roles or the island name for groups. Progress stays in this browser."
    )), btn(
      "nav:3",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("History"), t("Aktivitas", "Activity")),
      "soft wide"
    ), location.hostname.endsWith(".chatgpt.site") ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("a", { className: "source soft", href: "Bloomora.zip", download: "" }, I("Download", 16), t("Unduh kode sumber", "Download source code"))) : "")
  );
}
