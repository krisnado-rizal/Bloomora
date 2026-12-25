function animateBuild(i) {
  if (stillMode()) {
    render()
    World.burst(i)
    sound(3)
    toast(nameOf(i) + ' · ' + stateName(i))
    return
  }
  construction = {
    i,
    start: 0,
    duration: 3000,
    phase: -1,
  } 
  render()
  World.buildView(i)
  doc.className = 'buildingShot'
  BloomoraUI.show(
    'dialog',
    <>
      <div className="buildPlaque">
        <div className="row">
          {art(5, 42)}
          <div>
            <h2 id="dialog-title">
              <BloomoraUI.Region name="heading">
                {esc(nameOf(i))}
              </BloomoraUI.Region>
            </h2>
            <small aria-live="polite" />
          </div>
          {btn('story:built', t('Lewati', 'Skip'), 'soft')}
        </div>
        <progress
          max="1"
          value="0"
          aria-label={t('Pembangunan', 'Construction')}
        />
      </div>
    </>,
  )
  document.body.classList.add('cutscene')
  doc.showModal()
  construction.start = performance.now()
}
function finishConstruction() {
  if (!construction) return
  const i = construction.i
  construction = null
  doc.close()
  doc.className = ''
  document.body.classList.remove('cutscene')
  World.endView()
  render()
  World.burst(i)
  sound(4)
  toast(nameOf(i) + ' · ' + stateName(i))
}
function buildProgress(v) {
  const phase = Math.min(2, Math.floor(v * 3))
  if (phase !== construction.phase) {
    construction.phase = phase
    doc.querySelector('small').textContent = [
      t('Menyiapkan fondasi', 'Laying foundations'),
      t('Merakit struktur', 'Assembling the structure'),
      t('Menyelesaikan detail', 'Adding the final details'),
    ][phase]
    sound(phase + 1)
  }
  doc.querySelector('progress').value = v
}
const goodies = [
  [0, 75, 82, 52, 'Sakura', 'Cherry tree'],
  [1, 95, 54, 63, 'Air mancur', 'Fountain'],
  [2, 30, 40, 62, 'Jamur', 'Mushrooms'],
  [3, 60, 74, 63, 'Ayunan', 'Swing'],
  [4, 100, 90, 58, 'Kios', 'Stall'],
  [8, 80, 34, 30, 'Balon', 'Balloon'],
]
const cost = (i) =>
  p.built[i]
    ? [8, 5]
    : lots[i].cost ||
      [
        [5, 3],
        [5, 3],
        [5, 3],
        [4, 2],
        [6, 3],
      ][i]
function equipment() {
  modal(
    t('Peralatan pelayaran', 'Sailing equipment'),
    <>
      <div className="loot">
        {t('Bahan tim', 'Team materials')} {amt(1, p.wood)} {amt(2, p.rock)}
      </div>
      <p>
        {t(
          'Pilih lokasi untuk membuat peralatan pendukung dari kayu dan batu. Ketiga komponen utama didapat dari misi kru.',
          'Choose a site for optional equipment built with wood and stone. Crew missions earn the three main parts.',
        )}
      </p>
      <small>
        {sizeLabel()} · {esc(milestone())}
      </small>
      {viewList(
        lots.map((l, i) =>
          btn(
            'visit:' + i,
            <>
              {i >= 5 ? (
                <>
                  <span className="lotGlyph">{I(l.icon, 21)}</span>
                </>
              ) : (
                art([12, 5, 5, 13, 12][i])
              )}
              <div className="fill">
                <b>{esc(l.name)}</b>
                <small className={damage(i) ? 'red' : ''}>
                  {!p.built[i] ? nameOf(i) + ' · ' : ''}
                  {stateName(i)}
                </small>
              </div>
              {p.built[i] < 2 ? (
                <>
                  {amt(1, cost(i)[0])}
                  {amt(2, cost(i)[1])}
                </>
              ) : (
                I('Check')
              )}
              {I('ChevronRight', 14)}
            </>,
            'pick',
          ),
        ),
      )}
      {btn(
        'impact',
        <>
          {I('Clock3', 16)}
          {t('Simulasi tenggat', 'Deadline preview')}
        </>,
        'more',
      )}
    </>,
  )
}
function building(i) {
  if (missionIsland()) return station(i)
  let list = p.tasks.filter((a) => a.site === i && a.s !== 2),
    [w, s] = cost(i),
    enough = p.wood >= w && p.rock >= s,
    bad = damage(i)
  modal(
    nameOf(i),
    <>
      {i === 0 ? councilButton() : ''}
      {viewList(list.map((a) => quest(a)))}
      <div className="spread siteStock">
        <b className={bad ? 'red' : ''}>{stateName(i)}</b>
        <div className="row">
          {amt(1, p.wood)} {amt(2, p.rock)}
        </div>
      </div>
      {bad ? (
        <>
          <p>
            {t(
              'Selesaikan misi terlambat dan dapatkan persetujuan ketua untuk memulihkan lokasi ini.',
              'Get the overdue work approved to restore this site.',
            )}
          </p>
        </>
      ) : p.built[i] === 2 ? (
        ''
      ) : (
        <>
          {btn(
            'construct:' + i,
            <>
              {p.built[i]
                ? t('Tingkatkan', 'Upgrade')
                : t('Bangun ', 'Build ') + esc(lots[i].name)}{' '}
              {amt(1, w)}
              {amt(2, s)}
            </>,
            enough ? 'green wide' : 'soft wide',
          )}
          {!enough ? (
            <>
              <small>
                {t(
                  'Bahan belum cukup. Kirim laporan misi untuk ditinjau.',
                  'Not enough materials. Submit a quest for review.',
                )}
              </small>
            </>
          ) : (
            ''
          )}
        </>
      )}
      {leader()
        ? btn(
            'add:' + i,
            <>
              {I('Plus')}
              {t('Bagi misi', 'Assign quest')}
            </>,
            'soft wide',
          )
        : ''}
      {btn('gear', t('Peralatan pelayaran', 'Sailing equipment'), 'more')}
    </>,
  )
}
function construct(i) {
  if (missionIsland()) return
  let [w, s] = cost(i)
  if (!here(i)) return World.visit(i)
  if (damage(i) || p.built[i] === 2) return building(i)
  if (p.wood < w || p.rock < s) {
    const missing = [Math.max(0, w - p.wood), Math.max(0, s - p.rock)]
    return modal(
      t('Bahan belum cukup', 'More materials needed'),
      <>
        <p>
          {t('Kekurangan untuk ', 'Still needed for ')}
          {esc(lots[i].name)}
        </p>
        <div className="loot">
          {amt(1, missing[0])}
          {amt(2, missing[1])}
        </div>
        <p>
          {t(
            'Selesaikan misi dan minta ketua memeriksa laporan. Bahan masuk ke persediaan bersama saat laporan disetujui.',
            'Complete a quest and request review. Approval adds materials to team supplies.',
          )}
        </p>
        {leader() && pending().length
          ? btn(
              'review',
              <>
                {I('ClipboardCheck')}
                {t('Periksa laporan', 'Review reports')}
              </>,
              'green wide',
            )
          : btn(
              'nav:1',
              <>
                {I('ListChecks')}
                {t('Lihat misi', 'See quests')}
              </>,
              'green wide',
            )}
        {btn('visit:' + i, t('Kembali', 'Back'), 'more')}
      </>,
    )
  }
  p.built[i]++
  p.wood -= w
  p.rock -= s
  log(
    p.built[i] === 1 ? ['membangun', 'built'] : ['meningkatkan', 'upgraded'],
    lots[i].name,
  )
  closeModal()
  animateBuild(i)
}
function impact(days = 0) {
  modal(
    t('Simulasi tenggat', 'Deadline preview'),
    <>
      <p>
        {missionIsland()
          ? t(
              'Setelah tenggat, area tugas mulai layu. Setelah 24 jam area menjadi gersang. Persetujuan memulihkan area. Simulasi ini tidak mengubah data.',
              'Late sites start to wilt and dry out after 24 hours. Approval restores them. This preview does not change your data.',
            )
          : t(
              'Hari pertama, lahan mulai layu atau bangunan rusak. Hari kedua, lahan menjadi gersang atau bangunan runtuh sampai misi disetujui. Waktu berhenti saat ditinjau. Pratinjau ini tidak mengubah data.',
              'On day one land wilts or buildings suffer damage. On day two land dries up or buildings collapse until approval. The timer pauses during review. This preview never changes your data.',
            )}
      </p>
      <div className="row">
        {viewList(
          [0, 1, 3, 7].map((n) =>
            btn(
              'impact:' + n,
              n ? '+' + n + t(' hari', 'd') : t('Kini', 'Now'),
              days === n ? 'green' : 'soft',
            ),
          ),
        )}
      </div>
      {viewList(
        lots.map((l, i) => {
          if (missionIsland() && !atStation(i).length) return ''
          let d = damage(i, Date.now() + days * DAY)
          return (
            <>
              <div className="pick spread">
                <b>{nameOf(i)}</b>
                <span className={d ? 'red' : ''}>{stateName(i, d)}</span>
              </div>
            </>
          )
        }),
      )}
      {days
        ? btn(
            'future:' + days,
            t('Lihat perubahan di pulau', 'Preview island'),
            'green wide',
          )
        : ''}
      {btn('build', t('Kembali', 'Back'), 'more')}
    </>,
  )
}
function shop() {
  modal(
    <>
      {I('Store', 21)}
      {t('Toko dekorasi', 'Decoration shop')}
    </>,
    <>
      <div className="spread storeTop">
        <span className="row storeUser">
          {ava(me)} <b>{esc(me.name)}</b>
        </span>
        <div className="walletBar">
          <span className="wallet">{amt(0, me.gold)}</span>
          {btn(
            'demoCoins',
            <>
              {I('Plus', 14)}
              100
            </>,
            'soft demoCoin',
            t('Tambah 100 koin (demo)', 'Add 100 coins (demo)'),
          )}
        </div>
      </div>
      <p className="storeLead">
        {t(
          'Pilih dekorasi, lalu ketuk tempat di pulau. Biaya dipotong saat dipasang pertama kali.',
          'Pick an item, then tap the island. Pay only on first placement.',
        )}
      </p>
      <div className="shopgrid">
        {viewList(
          goodies.map(([i, c, , , id, en], j) => {
            let own = p.owned.includes(j),
              placed = p.decor.some((a) => a.j === j)
            return (
              <>
                <div>
                  {prop(i, 76)}
                  <strong>{t(id, en)}</strong>
                  {btn(
                    'buy:' + j,
                    own ? (
                      placed ? (
                        t('Pindah', 'Move')
                      ) : (
                        t('Pasang', 'Place')
                      )
                    ) : (
                      <>
                        {coin}
                        {c}
                      </>
                    ),
                    placed ? 'soft' : 'green',
                  )}
                  {placed
                    ? btn('putaway:' + j, t('Simpan', 'Store'), 'link')
                    : ''}
                </div>
              </>
            )
          }),
        )}
      </div>
      {btn(
        'play',
        <>
          {I('Gamepad2', 18)}
          {t('Main untuk koin', 'Play for coins')}
        </>,
        'more storePlay',
      )}
    </>,
    'store',
  )
}
function canPlace(x, z) {
  return (
    Math.hypot(x / 13.5, z / 9.8) < 0.79 * landScale &&
    !atlas.some((l) => Math.abs(l.x - x) < 2.3 && Math.abs(l.z - z) < 2.15) &&
    !p.decor.some(
      (a) => a.j !== placing && Math.hypot(x - a.x, z - a.z) < 1.4,
    ) &&
    Math.hypot(x - World.location().x, z - World.location().z) > 1 &&
    Math.hypot(x, z - 0.84) > 1
  )
}
function chooseSpot(x, z) {
  if (!canPlace(x, z))
    return toast(
      t(
        'Pilih lahan kosong di tengah pulau',
        'Choose open land inside the island',
      ),
    )
  let j = placing
  if (!p.owned.includes(j)) {
    if (me.gold < goodies[j][1]) return
    me.gold -= goodies[j][1]
    p.owned.push(j)
  }
  p.decor = p.decor.filter((a) => a.j !== j)
  p.decor.push({
    x,
    z,
    j,
  })
  log(['menempatkan', 'placed'], goodies[j].slice(4))
  endPlace()
  sound(2)
}
function endPlace() {
  placing = null
  preview = null
  render()
}
