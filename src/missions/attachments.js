const validLink = (url) => {
  try {
    return ['http:', 'https:'].includes(new URL(url).protocol)
  } catch {
    return false
  }
}
function openAttachments() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return resolve(null)
    const req = indexedDB.open('bloomora-reports', 1)
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains('files'))
        req.result.createObjectStore('files')
    }
    req.onerror = () => reject(req.error)
    req.onsuccess = () => resolve(req.result)
  })
}
function attachment(id, file) {
  return openAttachments().then(
    (storeDb) =>
      new Promise((resolve, reject) => {
        if (!storeDb) return resolve(undefined)
        const tx = storeDb.transaction('files', file ? 'readwrite' : 'readonly')
        const store = tx.objectStore('files')
        const op = file ? store.put(file, id) : store.get(id)
        tx.oncomplete = () => {
          storeDb.close()
          resolve(op.result)
        }
        tx.onabort = () => {
          storeDb.close()
          reject(tx.error)
        }
      }),
  )
}
function referencedAttachments(data = db) {
  const ids = new Set()
  for (const proj of data?.projects || []) {
    for (const task of proj?.tasks || []) {
      for (const rep of task?.reports || []) {
        if (rep?.file?.id) ids.add(rep.file.id)
      }
    }
  }
  return ids
}
function removeAttachments(ids) {
  const list = [...new Set((ids || []).filter(Boolean))]
  if (!list.length) return Promise.resolve(0)
  return openAttachments().then(
    (storeDb) =>
      new Promise((resolve, reject) => {
        if (!storeDb) return resolve(0)
        const tx = storeDb.transaction('files', 'readwrite')
        const store = tx.objectStore('files')
        for (const id of list) store.delete(id)
        tx.oncomplete = () => {
          storeDb.close()
          resolve(list.length)
        }
        tx.onabort = () => {
          storeDb.close()
          reject(tx.error)
        }
      }),
  )
}
function pruneAttachments(keep = referencedAttachments()) {
  const allowed = keep instanceof Set ? keep : new Set(keep || [])
  return openAttachments().then(
    (storeDb) =>
      new Promise((resolve, reject) => {
        if (!storeDb) return resolve(0)
        const tx = storeDb.transaction('files', 'readwrite')
        const store = tx.objectStore('files')
        const keysReq = store.getAllKeys()
        let removed = 0
        keysReq.onsuccess = () => {
          for (const key of keysReq.result || []) {
            if (!allowed.has(key)) {
              store.delete(key)
              removed++
            }
          }
        }
        tx.oncomplete = () => {
          storeDb.close()
          resolve(removed)
        }
        tx.onabort = () => {
          storeDb.close()
          reject(tx.error)
        }
      }),
  )
}
function clearAttachments() {
  return openAttachments().then(
    (storeDb) =>
      new Promise((resolve, reject) => {
        if (!storeDb) return resolve(false)
        const tx = storeDb.transaction('files', 'readwrite')
        tx.objectStore('files').clear()
        tx.oncomplete = () => {
          storeDb.close()
          resolve(true)
        }
        tx.onabort = () => {
          storeDb.close()
          reject(tx.error)
        }
      }),
  )
}
