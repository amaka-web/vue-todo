// IndexedDB service for offline sync
const DB_NAME = "TodoAppDB"
const DB_VERSION = 1
const TODOS_STORE = "todos"
const SYNC_QUEUE_STORE = "syncQueue"
const CHAT_STORE = "chatMessages"

let db: IDBDatabase

export const initDB = async (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      db = request.result
      resolve(db)
    }

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result

      if (!database.objectStoreNames.contains(TODOS_STORE)) {
        database.createObjectStore(TODOS_STORE, { keyPath: "id" })
      }

      if (!database.objectStoreNames.contains(SYNC_QUEUE_STORE)) {
        database.createObjectStore(SYNC_QUEUE_STORE, { keyPath: "id", autoIncrement: true })
      }

      if (!database.objectStoreNames.contains(CHAT_STORE)) {
        database.createObjectStore(CHAT_STORE, { keyPath: "id" })
      }
    }
  })
}

export const saveTodo = async (todo: any): Promise<void> => {
  const transaction = db.transaction([TODOS_STORE], "readwrite")
  const store = transaction.objectStore(TODOS_STORE)
  return new Promise((resolve, reject) => {
    const request = store.put(todo)
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve()
  })
}

export const getTodos = async (): Promise<any[]> => {
  const transaction = db.transaction([TODOS_STORE], "readonly")
  const store = transaction.objectStore(TODOS_STORE)
  return new Promise((resolve, reject) => {
    const request = store.getAll()
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })
}

export const deleteTodo = async (id: string): Promise<void> => {
  const transaction = db.transaction([TODOS_STORE], "readwrite")
  const store = transaction.objectStore(TODOS_STORE)
  return new Promise((resolve, reject) => {
    const request = store.delete(id)
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve()
  })
}

export const addToSyncQueue = async (event: any): Promise<void> => {
  const transaction = db.transaction([SYNC_QUEUE_STORE], "readwrite")
  const store = transaction.objectStore(SYNC_QUEUE_STORE)
  return new Promise((resolve, reject) => {
    const request = store.add(event)
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve()
  })
}

export const getSyncQueue = async (): Promise<any[]> => {
  const transaction = db.transaction([SYNC_QUEUE_STORE], "readonly")
  const store = transaction.objectStore(SYNC_QUEUE_STORE)
  return new Promise((resolve, reject) => {
    const request = store.getAll()
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })
}

export const clearSyncQueue = async (): Promise<void> => {
  const transaction = db.transaction([SYNC_QUEUE_STORE], "readwrite")
  const store = transaction.objectStore(SYNC_QUEUE_STORE)
  return new Promise((resolve, reject) => {
    const request = store.clear()
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve()
  })
}

export const saveChatMessage = async (message: any): Promise<void> => {
  const transaction = db.transaction([CHAT_STORE], "readwrite")
  const store = transaction.objectStore(CHAT_STORE)
  return new Promise((resolve, reject) => {
    const request = store.put(message)
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve()
  })
}

export const getChatMessages = async (): Promise<any[]> => {
  const transaction = db.transaction([CHAT_STORE], "readonly")
  const store = transaction.objectStore(CHAT_STORE)
  return new Promise((resolve, reject) => {
    const request = store.getAll()
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })
}
