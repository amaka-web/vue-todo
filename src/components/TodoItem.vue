<template>
  <div class="todo-item" :class="{ completed: todo.completed }">
    <div class="todo-content">
      <input
        type="checkbox"
        :checked="todo.completed"
        @change="toggleTodo"
        class="todo-checkbox"
      />
      <div class="todo-text">
        <h3 class="todo-title">{{ todo.title }}</h3>
        <p v-if="todo.description" class="todo-description">{{ todo.description }}</p>
        <div class="todo-meta">
          <span class="todo-date">{{ formatDate(todo.createdAt) }}</span>
          <span class="todo-time">{{ formatTime(todo.createdAt) }}</span>
          <span v-if="todo.syncStatus !== 'synced'" class="sync-status" :class="todo.syncStatus">
            {{ todo.syncStatus }}
          </span>
        </div>
      </div>
    </div>
    <button @click="deleteTodo" class="delete-btn">Delete</button>
  </div>
</template>

<script setup lang="ts">
import type{ Todo } from '../types';

interface Props {
  todo: Todo;
}

interface Emits {
  (e: 'toggle', id: string): void;
  (e: 'delete', id: string): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const toggleTodo = () => {
  emit('toggle', props.todo.id);
};

const deleteTodo = () => {
  emit('delete', props.todo.id);
};

const formatDate = (date: Date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const formatTime = (date: Date) => {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};
</script>

<style scoped>
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  transition: all 0.3s ease;
}

.todo-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.todo-item.completed {
  background: #f5f5f5;
  opacity: 0.7;
}

.todo-content {
  display: flex;
  gap: 1rem;
  flex: 1;
}

.todo-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
  margin-top: 0.25rem;
}

.todo-text {
  flex: 1;
}

.todo-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
}

.todo-item.completed .todo-title {
  text-decoration: line-through;
  color: #999;
}

.todo-description {
  margin: 0.25rem 0 0 0;
  font-size: 0.875rem;
  color: #666;
}

.todo-meta {
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: #999;
}

.todo-date,
.todo-time {
  display: flex;
  align-items: center;
}

.sync-status {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.7rem;
}

.sync-status.pending {
  background: #fff3cd;
  color: #856404;
}

.sync-status.failed {
  background: #f8d7da;
  color: #721c24;
}

.delete-btn {
  padding: 0.5rem 1rem;
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
  transition: background 0.3s ease;
}

.delete-btn:hover {
  background: #ff5252;
}
</style>
