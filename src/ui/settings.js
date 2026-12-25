// Generated from components/ui/settings.jsx by npm run build.
let settingsTab = "prefs";
function settings() {
  modal(
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Settings", 21), t("Pengaturan", "Settings")),
    /* @__PURE__ */ BloomoraUI.h(SettingsPanel, null),
    "settingsPanel"
  );
}
function SettingRow({
  act,
  iconName,
  title,
  desc,
  toggle,
  choices,
  active,
  chevron
}) {
  return /* @__PURE__ */ BloomoraUI.h(
    "button",
    {
      type: "button",
      className: "setRow" + (choices ? " hasSeg" : ""),
      "data-do": act,
      "aria-pressed": toggle ? !!active : void 0
    },
    /* @__PURE__ */ BloomoraUI.h("span", { className: "setIcon" + (active ? " on" : "") }, I(iconName, 20)),
    /* @__PURE__ */ BloomoraUI.h("span", { className: "setText" }, /* @__PURE__ */ BloomoraUI.h("b", null, title), desc ? /* @__PURE__ */ BloomoraUI.h("small", null, desc) : null),
    toggle ? /* @__PURE__ */ BloomoraUI.h(
      "span",
      {
        className: "setSwitch" + (active ? " on" : ""),
        "aria-hidden": "true"
      },
      /* @__PURE__ */ BloomoraUI.h("i", null)
    ) : choices ? /* @__PURE__ */ BloomoraUI.h("span", { className: "setSeg", "aria-hidden": "true" }, choices.map(([label, selected]) => /* @__PURE__ */ BloomoraUI.h("span", { className: selected ? "on" : "", key: label }, label))) : chevron ? /* @__PURE__ */ BloomoraUI.h("span", { className: "setArrow" }, I("ChevronRight", 18)) : null
  );
}
function SettingsPanel() {
  const [tab, setTab] = BloomoraUI.useState(settingsTab);
  function choose(next) {
    settingsTab = next;
    setTab(next);
  }
  const tabs = [
    ["prefs", "SlidersHorizontal", t("Preferensi", "Preferences")],
    ["voyage", "Compass", t("Perjalanan", "Voyage")],
    ["guide", "BookOpen", t("Panduan", "Guide")]
  ];
  const isCenter = db.cam === "center";
  return /* @__PURE__ */ BloomoraUI.h("div", { className: "setWrap" }, /* @__PURE__ */ BloomoraUI.h(
    "div",
    {
      className: "modalTabs",
      role: "tablist",
      "aria-label": t("Bagian pengaturan", "Settings sections")
    },
    tabs.map(([id, ic, label]) => /* @__PURE__ */ BloomoraUI.h(
      "button",
      {
        key: id,
        type: "button",
        role: "tab",
        "aria-selected": tab === id,
        className: tab === id ? "tabOn" : "",
        onClick: () => choose(id)
      },
      I(ic, 16),
      /* @__PURE__ */ BloomoraUI.h("span", null, label)
    ))
  ), tab === "prefs" && /* @__PURE__ */ BloomoraUI.h("div", { className: "setBody", role: "tabpanel" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "setGroup" }, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Kamera & Tampilan", "Camera & Display")), /* @__PURE__ */ BloomoraUI.h("div", { className: "setCard" }, /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "camMode",
      iconName: "LocateFixed",
      title: t("Mode kamera", "Camera mode"),
      desc: isCenter ? t(
        "Selalu mengikuti karakter ke tengah layar",
        "Always glides to center on your character"
      ) : t(
        "Tenang di tengah, geser halus saat mendekati tepi",
        "Calm at center, glides smoothly near edges"
      ),
      choices: [
        [t("Zona nyaman", "Soft zone"), !isCenter],
        [t("Ikuti pusat", "Centered"), isCenter]
      ],
      active: true
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "eco",
      iconName: "Settings2",
      title: t("Mode ringan", "Lite mode"),
      desc: t(
        "Resolusi lebih hemat untuk perangkat ringan",
        "Lower resolution for smoother performance"
      ),
      toggle: true,
      active: !!db.eco
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "settingsLang",
      iconName: "Globe",
      title: t("Bahasa", "Language"),
      desc: t("Indonesia / English", "English / Indonesia"),
      choices: [
        ["ID", !db.en],
        ["EN", !!db.en]
      ],
      active: true
    }
  ))), /* @__PURE__ */ BloomoraUI.h("div", { className: "setGroup" }, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Audio", "Audio")), /* @__PURE__ */ BloomoraUI.h("div", { className: "setCard" }, /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "score",
      iconName: db.noMusic ? "VolumeX" : "Volume2",
      title: t("Musik latar", "Background music"),
      desc: t(
        "Musik instrumental selama di pulau",
        "Instrumental music while on the island"
      ),
      toggle: true,
      active: !db.noMusic
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "settingsAudio",
      iconName: db.mute ? "VolumeX" : "Volume2",
      title: t("Audio game", "Game audio"),
      desc: t(
        "Seluruh musik dan efek suara klik/hadiah",
        "All music and click/reward sound effects"
      ),
      toggle: true,
      active: !db.mute
    }
  )))), tab === "voyage" && /* @__PURE__ */ BloomoraUI.h("div", { className: "setBody", role: "tabpanel" }, /* @__PURE__ */ BloomoraUI.h("div", { className: "setGroup" }, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Pulau & Kru", "Island & Crew")), /* @__PURE__ */ BloomoraUI.h("div", { className: "setCard" }, /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "story:menu",
      iconName: "Compass",
      title: t("Ekspedisi", "Expedition"),
      desc: t(
        "Jurnal pelayaran dan putar ulang kisah",
        "Ship’s log and story replay"
      ),
      chevron: true
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "projects",
      iconName: "Flag",
      title: t("Kelompok", "Crews"),
      desc: t(
        "Ganti, buat, atau ubah nama kru aktif",
        "Switch, create, or rename active crew"
      ),
      chevron: true
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "nav:3",
      iconName: "History",
      title: t("Ringkasan & aktivitas", "Overview & activity"),
      desc: t(
        "Statistik progres dan riwayat kerja tim",
        "Progress stats and team activity log"
      ),
      chevron: true
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "newProject",
      iconName: "House",
      title: t("Ke pelabuhan", "Back to harbour"),
      desc: t(
        "Kembali ke layar awal dan daftar teman",
        "Return to title screen and friend list"
      ),
      chevron: true
    }
  ))), /* @__PURE__ */ BloomoraUI.h("div", { className: "setGroup" }, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Hiburan & Pulau", "Island Fun")), /* @__PURE__ */ BloomoraUI.h("div", { className: "setCard" }, /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "shop",
      iconName: "Store",
      title: t("Toko dekorasi", "Decoration shop"),
      desc: t(
        "Hias pulau 3D dengan koin hasil tugas",
        "Decorate the 3D island with coins earned"
      ),
      chevron: true
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "play",
      iconName: "Gamepad2",
      title: t("Pasangan Mochi", "Mochi Match"),
      desc: t(
        "Mini-game kartu berhadiah +15 koin",
        "Card matching mini-game for +15 coins"
      ),
      chevron: true
    }
  ))), /* @__PURE__ */ BloomoraUI.h("div", { className: "setGroup" }, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Data & Demo", "Data & Demo")), /* @__PURE__ */ BloomoraUI.h("div", { className: "setCard" }, /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "guidedDemo",
      iconName: "Play",
      title: t("Mode demo terpandu", "Guided demo mode"),
      desc: t(
        "Ikuti alur penuh dengan form terisi otomatis & panduan live",
        "Walk the full flow with auto-filled forms & live guide"
      ),
      chevron: true
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "demoStart",
      iconName: "Compass",
      title: t("Muat kru siap pakai", "Load ready-made crew"),
      desc: t(
        "Langsung ke pulau dengan 4 anggota & 3 tugas contoh",
        "Jump straight to the island with 4 crew & 3 sample tasks"
      ),
      chevron: true
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "backupExport",
      iconName: "Download",
      title: t("Ekspor data (JSON)", "Export data (JSON)"),
      desc: t(
        "Unduh cadangan seluruh progres ke file",
        "Download a full progress backup file"
      ),
      chevron: true
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "backupImport",
      iconName: "Upload",
      title: t("Impor data (JSON)", "Import data (JSON)"),
      desc: t(
        "Pulihkan skenario atau progres dari file cadangan",
        "Restore a demo scenario or progress from backup"
      ),
      chevron: true
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "resetAsk",
      iconName: "Trash2",
      title: t("Reset semua data", "Reset all data"),
      desc: t(
        "Hapus seluruh simpanan lokal dan lampiran",
        "Clear all local saves and attachments"
      ),
      chevron: true
    }
  ))), /* @__PURE__ */ BloomoraUI.h("div", { className: "setGroup" }, /* @__PURE__ */ BloomoraUI.h("h3", null, t("Alat Tenggat", "Deadline Tools")), /* @__PURE__ */ BloomoraUI.h("div", { className: "setCard" }, /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "alerts",
      iconName: "Bell",
      title: t("Pengingat", "Reminders"),
      desc: t(
        "Daftar tugas mendesak dan melewati tenggat",
        "Tasks due within the hour or overdue"
      ),
      chevron: true
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    SettingRow,
    {
      act: "impact",
      iconName: "Clock3",
      title: t("Simulasi tenggat", "Deadline preview"),
      desc: t(
        "Pratinjau dampak keterlambatan pada pulau",
        "Preview overdue effects across the island"
      ),
      chevron: true
    }
  )))), tab === "guide" && /* @__PURE__ */ BloomoraUI.h("div", { className: "setBody", role: "tabpanel" }, /* @__PURE__ */ BloomoraUI.h(GuideContent, null)));
}
function GuideContent() {
  const keys = [
    ["WASD / ↑↓←→", t("Gerak karakter", "Move character")],
    ["E", t("Interaksi lokasi", "Interact")],
    ["M", t("Buka tugas", "Open tasks")],
    ["Q / R", t("Putar kamera", "Rotate camera")]
  ];
  if (missionIsland())
    return /* @__PURE__ */ BloomoraUI.h("div", { className: "guideBody" }, /* @__PURE__ */ BloomoraUI.h("ol", { className: "howTo" }, viewList(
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
          "Tugas yang disetujui dan mini-game Pasangan Mochi memberikan koin pribadi untuk membeli dan memasang dekorasi 3D di pulau lewat menu Dekor.",
          "Approved tasks and the Mochi Match mini-game earn personal coins to buy and place 3D decorations via the Decor menu."
        )
      ].map((s) => /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("li", null, s)))
    )), /* @__PURE__ */ BloomoraUI.h("div", { className: "keyGrid" }, keys.map(([k, label]) => /* @__PURE__ */ BloomoraUI.h("div", { className: "keyChip", key: k }, /* @__PURE__ */ BloomoraUI.h("kbd", null, k), /* @__PURE__ */ BloomoraUI.h("span", null, label)))), btn("nav:1", t("Daftar tugas", "Task list"), "green wide"));
  return /* @__PURE__ */ BloomoraUI.h("div", { className: "guideBody" }, /* @__PURE__ */ BloomoraUI.h("ol", { className: "howTo" }, /* @__PURE__ */ BloomoraUI.h("li", null, t(
    "Ketua membagi tiga misi di Galangan. Pilih tugas, lalu Main sebagai anggota. Berjalan ke lokasi, selesaikan tantangannya, dan kirim laporan.",
    "Assign three quests in the Shipyard. Choose a job and play as its assignee. Walk to the site, complete the challenge and submit a report."
  )), /* @__PURE__ */ BloomoraUI.h("li", null, t(
    "Beralih ke ketua lewat laporan untuk menyetujui atau meminta revisi. Persetujuan membuka komponen. Setelah semua misi selesai, ketuk tiga palu di kapal untuk pulang.",
    "Switch to the lead to approve or request changes. Approval unlocks each part. With all quests complete, tap the three hammers to sail home."
  )), /* @__PURE__ */ BloomoraUI.h("li", null, t(
    "Ruang suara bisa dibuka di Api Unggun atau Balai Kru. Gunakan menu Misi untuk menambah pekerjaan. Misi terlambat merusak area hingga disetujui.",
    "Open a voice room at the campfire or Crew Hall. Add work in Quests. Overdue tasks damage sites until approved."
  ))), /* @__PURE__ */ BloomoraUI.h("div", { className: "keyGrid" }, keys.map(([k, label]) => /* @__PURE__ */ BloomoraUI.h("div", { className: "keyChip", key: k }, /* @__PURE__ */ BloomoraUI.h("kbd", null, k), /* @__PURE__ */ BloomoraUI.h("span", null, label)))), btn(
    "nav:3",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("History"), t("Aktivitas", "Activity")),
    "soft wide"
  ));
}
function guide() {
  modal(
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, sailIcon(24), t("Cara bermain", "How to play")),
    /* @__PURE__ */ BloomoraUI.h(GuideContent, null),
    "guidePanel"
  );
}
function importBackupModal() {
  modal(
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Upload", 20), t("Impor cadangan (JSON)", "Import backup (JSON)")),
    form(
      "backup:import",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("p", null, t(
        "Pilih file .json hasil ekspor Bloomora. Data lokal saat ini akan diganti dengan isi cadangan.",
        "Choose a Bloomora .json backup file. Current local data will be replaced with the backup."
      )), /* @__PURE__ */ BloomoraUI.h("label", null, t("File cadangan (.json)", "Backup file (.json)"), /* @__PURE__ */ BloomoraUI.h(
        "input",
        {
          type: "file",
          name: "backup",
          accept: "application/json,.json",
          required: true
        }
      )), /* @__PURE__ */ BloomoraUI.h("small", { role: "alert", id: "backupError", className: "red" })),
      t("Pulihkan data", "Restore data"),
      btn(
        portOpen ? "close" : "settings",
        t("Batal", "Cancel"),
        "soft"
      )
    )
  );
}
function confirmResetModal() {
  modal(
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("TriangleAlert", 20), t("Reset semua data?", "Reset all data?")),
    /* @__PURE__ */ BloomoraUI.h("div", { className: "resetConfirm" }, /* @__PURE__ */ BloomoraUI.h("p", null, t(
      "Seluruh kru, tugas, riwayat laporan, teman lokal, dan lampiran di browser ini akan dihapus permanen. Preferensi bahasa, kamera, dan audio tetap disimpan.",
      "All crews, tasks, report history, local friends, and attachments in this browser will be permanently cleared. Language, camera, and audio preferences are kept."
    )), /* @__PURE__ */ BloomoraUI.h("div", { className: "actions" }, btn("settings", t("Batal", "Cancel"), "soft"), btn(
      "resetConfirm",
      /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Trash2", 16), t("Ya, hapus semua", "Yes, clear all")),
      "remove"
    )))
  );
}
