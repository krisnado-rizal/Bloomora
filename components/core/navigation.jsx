function go(i) {
  panorama = null
  closeModal()
  page = i
  ledgerFilter = 'all'
  ledgerView = 'list'
  placing = null
  preview = null
  future = 0
  who = -1
  query = ''
  filter = 0
  render()
  main.scrollTop = 0
  if (page)
    main.querySelector('h1')?.focus({
      preventScroll: true,
    })
  else
    $('#land').focus({
      preventScroll: true,
    })
}
function projects() {
  modal(
    t('Kelompok', 'Crews'),
    <>
      {viewList(
        db.projects.map((a, i) =>
          btn(
            'switch:' + i,
            <>
              {I('TreePalm')}
              {esc(a.name)}
              {db.idx === i ? I('Check') : ''}
            </>,
            'pick',
          ),
        ),
      )}
      {btn(
        'newProject',
        <>
          {I('Plus')}
          {t('Buat kelompok baru', 'New crew')}
        </>,
        'green wide',
      )}
      {leader()
        ? btn(
            'rename',
            <>
              {I('Pencil', 16)}
              {t('Edit kelompok aktif', 'Edit crew')}
            </>,
            'more',
          )
        : ''}
    </>,
  )
}
function editProject(edit) {
  if (!edit) return openPort()
  modal(
    t('Edit kelompok', 'Edit crew'),
    form(
      'rename',
      <>
        {field('name', t('Nama kelompok', 'Crew name'), p.name)}
        {field('isle', t('Nama pulau', 'Island name'), p.isle, 'text', 18)}
      </>,
    ),
  )
}
