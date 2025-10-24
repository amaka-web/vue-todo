<template>
  <form @submit.prevent="submitForm" class="todo-form">
    <div class="form-group">
      <input
        v-model="title"
        type="text"
        placeholder="Add a new todo..."
        class="form-input"
        required
      />
    </div>
    <div class="form-group">
      <textarea
        v-model="description"
        placeholder="Add a description (optional)"
        class="form-textarea"
        rows="2"
      ></textarea>
    </div>
    <button type="submit" class="submit-btn">Add Todo</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Emits {
  (e: 'submit', title: string, description?: string): void;
}

const emit = defineEmits<Emits>();

const title = ref('');
const description = ref('');

const submitForm = () => {
  if (title.value.trim()) {
    emit('submit', title.value, description.value || undefined);
    title.value = '';
    description.value = '';
  }
};
</script>

<style scoped>
.todo-form {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1rem;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s ease;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #4a90e2;
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
}

.submit-btn {
  width: 100%;
  padding: 0.75rem;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;
}

.submit-btn:hover {
  background: #357abd;
}
</style>
