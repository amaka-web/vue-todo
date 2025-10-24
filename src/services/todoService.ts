import type { Todo } from "../types"
import { saveTodo, getTodos, deleteTodo, addToSyncQueue } from "./storage"

export const createTodo = async (title: string, description?: string): Promise<Todo> => {
  console.log("[v0] Creating todo with title:", title, "description:", description)

  const todo: Todo = {
    id: crypto.randomUUID(),
    title,
    description,
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    syncStatus: "pending",
  }

  console.log("[v0] Todo object created:", todo)

  try {
    await saveTodo(todo)
    console.log("[v0] Todo saved to storage")

    await addToSyncQueue({
      type: "todo_added",
      data: todo,
      timestamp: new Date(),
    })
    console.log("[v0] Todo added to sync queue")
  } catch (error) {
    console.error("[v0] Error saving todo:", error)
    throw error
  }

  return todo
}

export const updateTodo = async (id: string, updates: Partial<Todo>): Promise<Todo> => {
  const todos = await getTodos()
  const todo = todos.find((t) => t.id === id)

  if (!todo) throw new Error("Todo not found")

  const updated: Todo = {
    ...todo,
    ...updates,
    updatedAt: new Date(),
    syncStatus: "pending",
  }

  await saveTodo(updated)
  await addToSyncQueue({
    type: "todo_updated",
    data: updated,
    timestamp: new Date(),
  })

  return updated
}

export const removeTodo = async (id: string): Promise<void> => {
  const todos = await getTodos()
  const todo = todos.find((t) => t.id === id)

  if (!todo) throw new Error("Todo not found")

  await deleteTodo(id)
  await addToSyncQueue({
    type: "todo_deleted",
    data: todo,
    timestamp: new Date(),
  })
}

export const fetchAllTodos = async (): Promise<Todo[]> => {
  return getTodos()
}
