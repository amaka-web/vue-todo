<template>
  <div class="app">
    <header class="app-header">
      <h1>My Todo App</h1>
      <div class="header-info">
        <span v-if="!isOnline" class="offline-indicator">Offline Mode</span>
        <span v-else class="online-indicator">Online</span>
      </div>
    </header>

    <main class="app-main">
      <div class="container">
        <div class="content-wrapper">
          <div class="todos-section">
            <TodoForm @submit="addTodo" />

            <div class="todos-header">
              <h2>Your Todos</h2>
              <div class="filter-buttons">
                <button
                  @click="filterStatus = 'all'"
                  :class="{ active: filterStatus === 'all' }"
                  class="filter-btn"
                >
                  All
                </button>
                <button
                  @click="filterStatus = 'active'"
                  :class="{ active: filterStatus === 'active' }"
                  class="filter-btn"
                >
                  Active
                </button>
                <button
                  @click="filterStatus = 'completed'"
                  :class="{ active: filterStatus === 'completed' }"
                  class="filter-btn"
                >
                  Completed
                </button>
              </div>
            </div>

            <div v-if="filteredTodos.length === 0" class="empty-state">
              <p>No todos yet. Create one to get started!</p>
            </div>

            <div v-else class="todos-list">
              <TodoItem
                v-for="todo in filteredTodos"
                :key="todo.id"
                :todo="todo"
                @toggle="toggleTodo"
                @delete="deleteTodo"
              />
            </div>
          </div>

          <aside class="chat-section">
            <ChatBox />
          </aside>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import TodoForm from './components/TodoForm.vue';
import TodoItem from './components/TodoItem.vue';
import ChatBox from './components/ChatBox.vue';
import type { Todo } from '@/types';
import { createTodo, updateTodo, removeTodo, fetchAllTodos } from './services/todoService';
import { initDB } from './services/storage';

const todos = ref<Todo[]>([]);
const filterStatus = ref<'all' | 'active' | 'completed'>('all');
const isOnline = ref(navigator.onLine);

const filteredTodos = computed(() => {
  return todos.value.filter((todo: Todo) => {
    if (filterStatus.value === 'active') return !todo.completed;
    if (filterStatus.value === 'completed') return todo.completed;
    return true;
  });
});

onMounted(async () => {
  await initDB();
  todos.value = await fetchAllTodos();

  window.addEventListener('online', () => {
    isOnline.value = true;
  });

  window.addEventListener('offline', () => {
    isOnline.value = false;
  });
});

const addTodo = async (title: string, description?: string) => {
  console.log("[v0] addTodo called with:", title, description)
  try {
    const newTodo = await createTodo(title, description);
    console.log("[v0] New todo created:", newTodo)
    todos.value.push(newTodo);
    console.log("[v0] Todo added to list, total todos:", todos.value.length)
  } catch (error) {
    console.error("[v0] Error in addTodo:", error)
  }
};

const toggleTodo = async (id: string) => {
  const todo = todos.value.find((t: Todo) => t.id === id);
  if (todo) {
    const updated = await updateTodo(id, { completed: !todo.completed });
    const index = todos.value.findIndex((t: Todo) => t.id === id);
    todos.value[index] = updated;
  }
};

const deleteTodo = async (id: string) => {
  await removeTodo(id);
  todos.value = todos.value.filter((t: Todo) => t.id !== id);
};
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: #f5f5f5;
}

.app-header {
  background: linear-gradient(135deg, #4a90e2 0%, #357abd 100%);
  color: white;
  padding: 2rem 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-header h1 {
  margin: 0;
  font-size: 2rem;
}

.header-info {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.offline-indicator,
.online-indicator {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
}

.offline-indicator {
  background: #ff6b6b;
  color: white;
}

.online-indicator {
  background: #51cf66;
  color: white;
}

.app-main {
  padding: 2rem 1rem;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
}

.todos-section {
  flex: 1;
}

.todos-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.todos-header h2 {
  margin: 0;
  font-size: 1.5rem;
}

.filter-buttons {
  display: flex;
  gap: 0.5rem;
}

.filter-btn {
  padding: 0.5rem 1rem;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  border-color: #4a90e2;
}

.filter-btn.active {
  background: #4a90e2;
  color: white;
  border-color: #4a90e2;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  background: white;
  border-radius: 8px;
  color: #999;
}

.todos-list {
  display: flex;
  flex-direction: column;
}

.chat-section {
  position: sticky;
  top: 2rem;
  height: fit-content;
}

@media (max-width: 1024px) {
  .content-wrapper {
    grid-template-columns: 1fr;
  }

  .chat-section {
    position: static;
  }
}

@media (max-width: 768px) {
  .app-header {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .app-header h1 {
    font-size: 1.5rem;
  }

  .todos-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .filter-buttons {
    width: 100%;
  }

  .filter-btn {
    flex: 1;
  }
}
</style>
