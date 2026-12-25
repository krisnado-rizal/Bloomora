const load = (m) =>
  p.tasks.reduce(
    (v, a) => v + (a.m === m && ![2, 3].includes(a.s) ? a.h : 0),
    0,
  )
function memberRow(m, i, full = false) {
  let h = load(i),
    ratio = h / m.cap
  return btn(
    'member:' + i,
    <>
      {ava(m, 42)}
      <div className="fill">
        <div className="spread">
          <strong>
            {esc(m.name)} {i === p.lead ? I('Crown', 16) : ''}{' '}
            {i === p.active ? (
              <>
                <small>{t('(Kamu)', '(You)')}</small>
              </>
            ) : (
              ''
            )}
          </strong>
          <span className={ratio > 1 ? 'red' : ''}>
            {h}/{m.cap} {t('jam', 'h')}
          </span>
        </div>
        {progress(
          100 * ratio,
          ratio > 1 ? 'danger' : ratio > 0.75 ? 'amber' : 'tone' + (i % 4),
        )}
        {full ? (
          <>
            <small>
              {p.tasks.filter((a) => a.m === i && a.s === 2).length}{' '}
              {t('misi selesai', 'quests completed')} · {m.xp} XP ·{' '}
              {ratio > 1
                ? t('Beban berlebih', 'Overloaded')
                : t('Dalam kapasitas', 'Within capacity')}
            </small>
          </>
        ) : (
          ''
        )}
      </div>
      {full ? I('Pencil', 16) : ''}
    </>,
    'member',
  )
}
function balance() {
  const n = p.members.filter((m, i) => load(i) > m.cap).length
  return btn(
    'balance',
    <>
      {I(n ? 'TriangleAlert' : 'CircleCheck', 17)}
      {n
        ? n +
          t(
            ' anggota kelebihan beban',
            ' overloaded member' + (n > 1 ? 's' : ''),
          )
        : t('Beban tim seimbang', 'Workload balanced')}
      {I('ChevronRight', 15)}
    </>,
    'balance ' + (n ? 'warn' : ''),
  )
}
function CrewRoster() {
  return (
    <>
      <div className="grid">
        <section>
          <h2>
            {I('ChartNoAxesColumn')}
            {t('Kapasitas per proyek', 'Project capacity')}
          </h2>
          <p>
            {t(
              'Estimasi jam misi aktif dibandingkan dengan jam tersedia. Pilih anggota untuk mengubah kapasitas atau avatar.',
              'Estimated hours for open quests compared with available hours. Select a member to edit capacity or avatar.',
            )}
          </p>
          {viewList(p.members.map((m, i) => memberRow(m, i, true)))}
          {balance()}
        </section>
        <section>
          <h2>
            {I('Trophy')}
            {t('Pencapaian', 'Achievements')}
          </h2>
          {badges()}{' '}
          {btn(
            'profile',
            <>
              {t('Ganti peran', 'Switch role')}
              {I('ArrowRight')}
            </>,
            'soft wide',
          )}
        </section>
      </div>
    </>
  )
}
function badges() {
  return viewList(
    [
      [7, t('Tunas pertama', 'First sprout'), done, 1],
      [
        4,
        t('Kru kompak', 'United crew'),
        p.members.filter(
          (m, i) => i !== p.lead && p.tasks.some((a) => a.m === i && a.s === 2),
        ).length,
        Math.max(1, p.members.length - 1),
      ],
      missionIsland()
        ? [5, t('Kapal lengkap', 'Ship ready'), cargo(), sections()]
        : [5, t('Pulau sempurna', 'Perfect island'), percent, 100],
    ].map(([i, s, v, n]) => (
      <>
        <div className={'badge ' + (v < n ? 'locked' : '')}>
          {prop(i, 64)}
          <div className="fill">
            <strong>{s}</strong>
            <small>
              {
                [
                  t('Misi selesai', 'Completed quests'),
                  t('Kontributor', 'Contributors'),
                  missionIsland()
                    ? t('Bagian kapal', 'Ship parts')
                    : t('Progres (%)', 'Progress (%)'),
                ][[7, 4, 5].indexOf(i)]
              }{' '}
              · {v}/{n}
            </small>
          </div>
          {I(v < n ? 'Lock' : 'CircleCheck')}
        </div>
      </>
    )),
  )
}
function profile() {
  modal(
    t('Ganti peran', 'Switch role'),
    <>
      <div className="identity">
        {ava(me, 62)}
        <div className="fill">
          <h2>{esc(me.name)}</h2>
          <b>
            Lv. {1 + Math.floor(me.xp / 100)} · {me.xp} XP
          </b>
          {missionIsland() ? (
            ''
          ) : (
            <>
              {' '}
              · {coin} {me.gold}
            </>
          )}
        </div>
        {icon('member:' + p.active, 'Pencil', t('Edit profil', 'Edit profile'))}
      </div>
      <p>
        {t(
          'Simulasi di satu browser. Pilih pelaksana untuk bermain atau peninjau untuk memeriksa laporan.',
          'Single-browser demo. Choose the assignee to play or the reviewer to check reports.',
        )}
      </p>
      {viewList(
        p.members.map((a, i) =>
          btn(
            'person:' + i,
            <>
              {ava(a)}
              {esc(a.name)} <small>{role(i)}</small>
              {p.active === i ? I('Check') : ''}
            </>,
            'pick',
          ),
        ),
      )}
      {leader()
        ? btn(
            'member:new',
            <>
              {I('UserPlus')}
              {t('Undang teman', 'Invite friends')}
            </>,
            'soft wide',
          )
        : ''}
      {btn(
        'projects',
        <>
          {I('Flag')}
          {t('Ganti atau buat kelompok', 'Switch or create crew')}
        </>,
        'more',
      )}
    </>,
  )
}
function editMember(k) {
  if (!leader() && +k !== p.active) return profile()
  let m = p.members[k] || person('', p.members.length % 9)
  chosen = m.av
  modal(
    k === 'new'
      ? t('Undang teman', 'Invite friends')
      : t('Edit anggota', 'Edit member'),
    form(
      'member:' + k,
      <>
        {field('name', t('Nama', 'Name'), m.name, 'text', 18)}
        {field(
          'cap',
          t('Kapasitas proyek (jam)', 'Project capacity (hours)'),
          m.cap,
          'number',
        )}
        <b>Avatar</b>
        <div className="avatars">
          {viewList(
            Array.from(
              {
                length: 9,
              },
              (_, i) =>
                btn(
                  'avatar:' + i,
                  sprite(i, 60),
                  i === chosen ? 'chosen' : '',
                  'Avatar ' + (i + 1),
                ),
            ),
          )}
        </div>
      </>,
    ),
  )
}
function balanceDialog() {
  let rec = []
  p.members.forEach((m, i) => {
    const excess = load(i) - m.cap
    if (excess <= 0) return
    let arr = []
    p.tasks
      .filter((a) => a.m === i && a.s < 2)
      .forEach((a) =>
        p.members.forEach((b, j) => {
          if (j !== p.lead && load(j) + a.h <= b.cap)
            arr.push({
              a,
              j,
              score:
                Math.max(0, excess - a.h) * 10000 +
                a.s * 1000 +
                (load(j) + a.h) / b.cap,
            })
        }),
      )
    let best = arr.sort((a, b) => a.score - b.score)[0]
    rec.push(
      <>
        <h3>
          {esc(m.name)} · +{excess} {t('jam', 'hours')}
        </h3>
        {best ? (
          <>
            <p>
              {esc(best.a.title)} · {best.a.h} {t('jam', 'hours')}
            </p>
            <p>
              {esc(m.name)} {load(i)} → {load(i) - best.a.h} ·{' '}
              {esc(p.members[best.j].name)} {load(best.j)} →{' '}
              {load(best.j) + best.a.h}
            </p>
            {leader()
              ? btn(
                  'move:' + best.a.id + ':' + best.j,
                  <>
                    {I('ArrowRightLeft', 17)}
                    {t('Alihkan ke ', 'Assign to ')}
                    {esc(p.members[best.j].name)}
                  </>,
                  'green wide',
                )
              : btn(
                  'person:' + p.lead,
                  t('Beralih ke ketua', 'Switch to lead'),
                  'soft wide',
                )}
          </>
        ) : (
          <>
            <p>
              {t(
                'Tidak cukup kapasitas. Pecah misi atau tambah anggota.',
                'Insufficient capacity. Split quests or add a member.',
              )}
            </p>
          </>
        )}
      </>,
    )
  })
  modal(
    t('Pembagian beban', 'Workload balance'),
    <>
      <p>
        {t(
          'Saran mengutamakan pengurangan kelebihan jam, misi yang belum dimulai, dan anggota dengan kapasitas tersisa.',
          'Suggestions prioritize reducing excess hours, unstarted quests and teammates with spare capacity.',
        )}
      </p>
      {viewList(rec) ||
        empty(
          t('Semua anggota dalam kapasitas', 'Everyone is within capacity'),
        )}
      {btn('nav:2', t('Lihat tim', 'View team'), 'more')}
    </>,
  )
}
