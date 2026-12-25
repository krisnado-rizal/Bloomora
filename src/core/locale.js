const t = (id, en) => (db.en ? en : id),
  tr = (x) => (Array.isArray(x) ? t(...x) : x)

const tabs = () => [
  t('Beranda', 'Home'),
  missionIsland()
    ? t('Daftar tugas', 'Task list')
    : t('Papan Misi', 'Quest Board'),
  t('Tim', 'Team'),
  t('Ringkasan tim', 'Team overview'),
]
const statuses = () => [
  t('Belum Mulai', 'To Do'),
  t('Dikerjakan', 'In Progress'),
  t('Selesai', 'Done'),
  t('Ditinjau', 'In review'),
  t('Revisi', 'Revise'),
]
const ranks = () => [
  t('Rendah', 'Low'),
  t('Sedang', 'Medium'),
  t('Tinggi', 'High'),
]
const fmt = (d) =>
  d === date()
    ? t('Hari ini', 'Today')
    : d === date(1)
      ? t('Besok', 'Tomorrow')
      : new Date(d + 'T12:00').toLocaleDateString(t('id-ID', 'en-GB'), {
          day: 'numeric',
          month: 'short',
          ...(d.slice(0, 4) !== date().slice(0, 4) ? { year: 'numeric' } : {}),
        })
