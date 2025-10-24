export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  createdAt: Date
  updatedAt: Date
  syncStatus: "synced" | "pending" | "failed"
}

export interface ChatMessage {
  id: string
  text: string
  timestamp: Date
  sender: "user" | "bot"
}

export interface SyncEvent {
  type: "todo_added" | "todo_updated" | "todo_deleted"
  data: Todo
  timestamp: Date
}
