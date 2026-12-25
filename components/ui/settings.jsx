let settingsTab = 'prefs'

function settings() {
  modal(
    <>
      {I('Settings', 21)}
      {t('Pengaturan', 'Settings')}
    </>,
    <SettingsPanel />,
    'settingsPanel',
  )
}

function SettingRow({
  act,
  iconName,
  title,
  desc,
  toggle,
  choices,
  active,
  chevron,
}) {
  return (
    <button
      type="button"
      className={'setRow' + (choices ? ' hasSeg' : '')}
      data-do={act}
      aria-pressed={toggle ? !!active : undefined}
    >
      <span className={'setIcon' + (active ? ' on' : '')}>
        {I(iconName, 20)}
      </span>
      <span className="setText">
        <b>{title}</b>
        {desc ? <small>{desc}</small> : null}
      </span>
      {toggle ? (
        <span
          className={'setSwitch' + (active ? ' on' : '')}
          aria-hidden="true"
        >
          <i />
        </span>
      ) : choices ? (
        <span className="setSeg" aria-hidden="true">
          {choices.map(([label, selected]) => (
            <span className={selected ? 'on' : ''} key={label}>
              {label}
            </span>
          ))}
        </span>
      ) : chevron ? (
        <span className="setArrow">{I('ChevronRight', 18)}</span>
      ) : null}
    </button>
  )
}

function SettingsPanel() {
  const [tab, setTab] = BloomoraUI.useState(settingsTab)
  function choose(next) {
    settingsTab = next
    setTab(next)
  }
  const tabs = [
    ['prefs', 'SlidersHorizontal', t('Preferensi', 'Preferences')],
    ['voyage', 'Compass', t('Perjalanan', 'Voyage')],
    ['guide', 'BookOpen', t('Panduan', 'Guide')],
  ]
  const isCenter = db.cam === 'center'
  return (
    <div className="setWrap">
      <div
        className="modalTabs"
        role="tablist"
        aria-label={t('Bagian pengaturan', 'Settings sections')}
      >
        {tabs.map(([id, ic, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? 'tabOn' : ''}
            onClick={() => choose(id)}
          >
            {I(ic, 16)}
            <span>{label}</span>
          </button>
        ))}
      </div>

      {tab === 'prefs' && (
        <div className="setBody" role="tabpanel">
          <div className="setGroup">
            <h3>{t('Kamera & Tampilan', 'Camera & Display')}</h3>
            <div className="setCard">
              <SettingRow
                act="camMode"
                iconName="LocateFixed"
                title={t('Mode kamera', 'Camera mode')}
                desc={
                  isCenter
                    ? t(
                        'Selalu mengikuti karakter ke tengah layar',
                        'Always glides to center on your character',
                      )
                    : t(
                        'Tenang di tengah, geser halus saat mendekati tepi',
                        'Calm at center, glides smoothly near edges',
                      )
                }
                choices={[
                  [t('Zona nyaman', 'Soft zone'), !isCenter],
                  [t('Ikuti pusat', 'Centered'), isCenter],
                ]}
                active
              />
              <SettingRow
                act="eco"
                iconName="Settings2"
                title={t('Mode ringan', 'Lite mode')}
                desc={t(
                  'Resolusi lebih hemat untuk perangkat ringan',
                  'Lower resolution for smoother performance',
                )}
                toggle
                active={!!db.eco}
              />
              <SettingRow
                act="settingsLang"
                iconName="Globe"
                title={t('Bahasa', 'Language')}
                desc={t('Indonesia / English', 'English / Indonesia')}
                choices={[
                  ['ID', !db.en],
                  ['EN', !!db.en],
                ]}
                active
              />
            </div>
          </div>

          <div className="setGroup">
            <h3>{t('Audio', 'Audio')}</h3>
            <div className="setCard">
              <SettingRow
                act="score"
                iconName={db.noMusic ? 'VolumeX' : 'Volume2'}
                title={t('Musik latar', 'Background music')}
                desc={t(
                  'Musik instrumental selama di pulau',
                  'Instrumental music while on the island',
                )}
                toggle
                active={!db.noMusic}
              />
              <SettingRow
                act="settingsAudio"
                iconName={db.mute ? 'VolumeX' : 'Volume2'}
                title={t('Audio game', 'Game audio')}
                desc={t(
                  'Seluruh musik dan efek suara klik/hadiah',
                  'All music and click/reward sound effects',
                )}
                toggle
                active={!db.mute}
              />
            </div>
          </div>
        </div>
      )}

      {tab === 'voyage' && (
        <div className="setBody" role="tabpanel">
          <div className="setGroup">
            <h3>{t('Pulau & Kru', 'Island & Crew')}</h3>
            <div className="setCard">
              <SettingRow
                act="story:menu"
                iconName="Compass"
                title={t('Ekspedisi', 'Expedition')}
                desc={t(
                  'Jurnal pelayaran dan putar ulang kisah',
                  'Ship’s log and story replay',
                )}
                chevron
              />
              <SettingRow
                act="projects"
                iconName="Flag"
                title={t('Kelompok', 'Crews')}
                desc={t(
                  'Ganti, buat, atau ubah nama kru aktif',
                  'Switch, create, or rename active crew',
                )}
                chevron
              />
              <SettingRow
                act="nav:3"
                iconName="History"
                title={t('Ringkasan & aktivitas', 'Overview & activity')}
                desc={t(
                  'Statistik progres dan riwayat kerja tim',
                  'Progress stats and team activity log',
                )}
                chevron
              />
              <SettingRow
                act="newProject"
                iconName="House"
                title={t('Ke pelabuhan', 'Back to harbour')}
                desc={t(
                  'Kembali ke layar awal dan daftar teman',
                  'Return to title screen and friend list',
                )}
                chevron
              />
            </div>
          </div>

          <div className="setGroup">
            <h3>{t('Hiburan & Pulau', 'Island Fun')}</h3>
            <div className="setCard">
              <SettingRow
                act="shop"
                iconName="Store"
                title={t('Toko dekorasi', 'Decoration shop')}
                desc={t(
                  'Hias pulau 3D dengan koin hasil tugas',
                  'Decorate the 3D island with coins earned',
                )}
                chevron
              />
              <SettingRow
                act="play"
                iconName="Gamepad2"
                title={t('Pasangan Mochi', 'Mochi Match')}
                desc={t(
                  'Mini-game kartu berhadiah +15 koin',
                  'Card matching mini-game for +15 coins',
                )}
                chevron
              />
            </div>
          </div>

          <div className="setGroup">
            <h3>{t('Data & Demo', 'Data & Demo')}</h3>
            <div className="setCard">
              <SettingRow
                act="guidedDemo"
                iconName="Play"
                title={t('Mode demo terpandu', 'Guided demo mode')}
                desc={t(
                  'Ikuti alur penuh dengan form terisi otomatis & panduan live',
                  'Walk the full flow with auto-filled forms & live guide',
                )}
                chevron
              />
              <SettingRow
                act="demoStart"
                iconName="Compass"
                title={t('Muat kru siap pakai', 'Load ready-made crew')}
                desc={t(
                  'Langsung ke pulau dengan 4 anggota & 3 tugas contoh',
                  'Jump straight to the island with 4 crew & 3 sample tasks',
                )}
                chevron
              />
              <SettingRow
                act="backupExport"
                iconName="Download"
                title={t('Ekspor data (JSON)', 'Export data (JSON)')}
                desc={t(
                  'Unduh cadangan seluruh progres ke file',
                  'Download a full progress backup file',
                )}
                chevron
              />
              <SettingRow
                act="backupImport"
                iconName="Upload"
                title={t('Impor data (JSON)', 'Import data (JSON)')}
                desc={t(
                  'Pulihkan skenario atau progres dari file cadangan',
                  'Restore a demo scenario or progress from backup',
                )}
                chevron
              />
              <SettingRow
                act="resetAsk"
                iconName="Trash2"
                title={t('Reset semua data', 'Reset all data')}
                desc={t(
                  'Hapus seluruh simpanan lokal dan lampiran',
                  'Clear all local saves and attachments',
                )}
                chevron
              />
            </div>
          </div>

          <div className="setGroup">
            <h3>{t('Alat Tenggat', 'Deadline Tools')}</h3>
            <div className="setCard">
              <SettingRow
                act="alerts"
                iconName="Bell"
                title={t('Pengingat', 'Reminders')}
                desc={t(
                  'Daftar tugas mendesak dan melewati tenggat',
                  'Tasks due within the hour or overdue',
                )}
                chevron
              />
              <SettingRow
                act="impact"
                iconName="Clock3"
                title={t('Simulasi tenggat', 'Deadline preview')}
                desc={t(
                  'Pratinjau dampak keterlambatan pada pulau',
                  'Preview overdue effects across the island',
                )}
                chevron
              />
            </div>
          </div>
        </div>
      )}

      {tab === 'guide' && (
        <div className="setBody" role="tabpanel">
          <GuideContent />
        </div>
      )}
    </div>
  )
}

function GuideContent() {
  const keys = [
    ['WASD / ↑↓←→', t('Gerak karakter', 'Move character')],
    ['E', t('Interaksi lokasi', 'Interact')],
    ['M', t('Buka tugas', 'Open tasks')],
    ['Q / R', t('Putar kamera', 'Rotate camera')],
  ]
  if (missionIsland())
    return (
      <div className="guideBody">
        <ol className="howTo">
          {viewList(
            [
              t(
                'Ketua memilih Bagi tugas, pekerjaan, tenggat, dan bahan kapal. Ketua boleh ikut mengerjakan tugas jika menunjuk anggota lain sebagai peninjau.',
                'The lead assigns work, deadlines and materials. Leads can take a task if they select another member to review it.',
              ),
              t(
                'Buka Tugas, pilih Main sebagai. Karaktermu akan berjalan ke lokasi. Kerjakan tugas di luar permainan, lalu buka Kirim hasil.',
                'Open Tasks and choose Play as to walk to your station. Do the work outside the game and choose Submit work.',
              ),
              t(
                'Tuliskan hasilnya, lalu mainkan tantangan untuk menyiapkan bahan. Periksa laporan dan kirim ke peninjau.',
                'Write a report, prepare the material in a mini-game and send it for review.',
              ),
              t(
                'Beralih ke peninjau yang tertera. Jika diminta revisi, perbaiki dan kirim ulang. Bahan diterima setelah laporan disetujui.',
                'Switch to the designated reviewer. If changes are needed, revise and resubmit. Approval earns the material.',
              ),
              t(
                'Galangan menampilkan kemajuan kapal. Setelah semua tugas disetujui, pasang bagian yang rusak untuk pulang.',
                'The Shipyard shows your progress. After all jobs are approved, fit the damaged parts to head home.',
              ),
              t(
                'Ketuk lonceng untuk tenggat terdekat. Pengingat muncul dalam satu jam terakhir selama permainan terbuka. Penilaian menjeda waktu.',
                'Tap the bell for deadlines. Reminders appear in the last hour while the game is open. Review time is paused.',
              ),
              t(
                'Tugas yang disetujui dan mini-game Pasangan Mochi memberikan koin pribadi untuk membeli dan memasang dekorasi 3D di pulau lewat menu Dekor.',
                'Approved tasks and the Mochi Match mini-game earn personal coins to buy and place 3D decorations via the Decor menu.',
              ),
            ].map((s) => (
              <>
                <li>{s}</li>
              </>
            )),
          )}
        </ol>
        <div className="keyGrid">
          {keys.map(([k, label]) => (
            <div className="keyChip" key={k}>
              <kbd>{k}</kbd>
              <span>{label}</span>
            </div>
          ))}
        </div>
        {btn('nav:1', t('Daftar tugas', 'Task list'), 'green wide')}
      </div>
    )
  return (
    <div className="guideBody">
      <ol className="howTo">
        <li>
          {t(
            'Ketua membagi tiga misi di Galangan. Pilih tugas, lalu Main sebagai anggota. Berjalan ke lokasi, selesaikan tantangannya, dan kirim laporan.',
            'Assign three quests in the Shipyard. Choose a job and play as its assignee. Walk to the site, complete the challenge and submit a report.',
          )}
        </li>
        <li>
          {t(
            'Beralih ke ketua lewat laporan untuk menyetujui atau meminta revisi. Persetujuan membuka komponen. Setelah semua misi selesai, ketuk tiga palu di kapal untuk pulang.',
            'Switch to the lead to approve or request changes. Approval unlocks each part. With all quests complete, tap the three hammers to sail home.',
          )}
        </li>
        <li>
          {t(
            'Ruang suara bisa dibuka di Api Unggun atau Balai Kru. Gunakan menu Misi untuk menambah pekerjaan. Misi terlambat merusak area hingga disetujui.',
            'Open a voice room at the campfire or Crew Hall. Add work in Quests. Overdue tasks damage sites until approved.',
          )}
        </li>
      </ol>
      <div className="keyGrid">
        {keys.map(([k, label]) => (
          <div className="keyChip" key={k}>
            <kbd>{k}</kbd>
            <span>{label}</span>
          </div>
        ))}
      </div>
      {btn(
        'nav:3',
        <>
          {I('History')}
          {t('Aktivitas', 'Activity')}
        </>,
        'soft wide',
      )}
    </div>
  )
}

function guide() {
  modal(
    <>
      {sailIcon(24)}
      {t('Cara bermain', 'How to play')}
    </>,
    <GuideContent />,
    'guidePanel',
  )
}

function importBackupModal() {
  modal(
    <>
      {I('Upload', 20)}
      {t('Impor cadangan (JSON)', 'Import backup (JSON)')}
    </>,
    form(
      'backup:import',
      <>
        <p>
          {t(
            'Pilih file .json hasil ekspor Bloomora. Data lokal saat ini akan diganti dengan isi cadangan.',
            'Choose a Bloomora .json backup file. Current local data will be replaced with the backup.',
          )}
        </p>
        <label>
          {t('File cadangan (.json)', 'Backup file (.json)')}
          <input
            type="file"
            name="backup"
            accept="application/json,.json"
            required
          />
        </label>
        <small role="alert" id="backupError" className="red" />
      </>,
      t('Pulihkan data', 'Restore data'),
      btn(
        portOpen ? 'close' : 'settings',
        t('Batal', 'Cancel'),
        'soft',
      ),
    ),
  )
}

function confirmResetModal() {
  modal(
    <>
      {I('TriangleAlert', 20)}
      {t('Reset semua data?', 'Reset all data?')}
    </>,
    <div className="resetConfirm">
      <p>
        {t(
          'Seluruh kru, tugas, riwayat laporan, teman lokal, dan lampiran di browser ini akan dihapus permanen. Preferensi bahasa, kamera, dan audio tetap disimpan.',
          'All crews, tasks, report history, local friends, and attachments in this browser will be permanently cleared. Language, camera, and audio preferences are kept.',
        )}
      </p>
      <div className="actions">
        {btn('settings', t('Batal', 'Cancel'), 'soft')}
        {btn(
          'resetConfirm',
          <>
            {I('Trash2', 16)}
            {t('Ya, hapus semua', 'Yes, clear all')}
          </>,
          'remove',
        )}
      </div>
    </div>,
  )
}
