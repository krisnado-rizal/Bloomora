const validLink = (url) => {
  try {
    return ['http:', 'https:'].includes(new URL(url).protocol)
  } catch {
    return false
  }
}
function attachment(id, file) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('bloomora-reports', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('files')
    req.onerror = () => reject(req.error)
    req.onsuccess = () => {
      const db = req.result,
        tx = db.transaction('files', file ? 'readwrite' : 'readonly'),
        store = tx.objectStore('files')
      const op = file ? store.put(file, id) : store.get(id)
      tx.oncomplete = () => {
        db.close()
        resolve(op.result)
      }
      tx.onabort = () => {
        db.close()
        reject(tx.error)
      }
    }
  })
}
