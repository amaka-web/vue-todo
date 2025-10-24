<template>
  <div class="chat-container">
    <div class="chat-header">
      <h2>Chat Assistant</h2>
    </div>
    <div class="chat-messages">
      <div
        v-for="message in messages"
        :key="message.id"
        class="message"
        :class="message.sender"
      >
        <div class="message-content">
          <p>{{ message.text }}</p>
          <span class="message-time">{{ formatTime(message.timestamp) }}</span>
        </div>
      </div>
    </div>
    <div class="chat-input-area">
      <input
        v-model="inputText"
        type="text"
        placeholder="Type a message..."
        @keyup.enter="sendMessage"
        class="chat-input"
      />
      <button @click="sendMessage" class="send-btn">Send</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';
import type{ ChatMessage } from '../types';
import { sendMessage as sendChatMessage, fetchChatHistory } from '../services/chatService';

const messages = ref<ChatMessage[]>([]);
const inputText = ref('');
const chatMessagesDiv = ref<HTMLElement>();

onMounted(async () => {
  messages.value = await fetchChatHistory();
  scrollToBottom();
});

const sendMessage = async () => {
  if (inputText.value.trim()) {
    const response = await sendChatMessage(inputText.value);
    messages.value.push({
      id: crypto.randomUUID(),
      text: inputText.value,
      timestamp: new Date(),
      sender: 'user',
    });
    messages.value.push(response);
    inputText.value = '';
    await nextTick();
    scrollToBottom();
  }
};

const scrollToBottom = () => {
  const container = document.querySelector('.chat-messages');
  if (container) {
    container.scrollTop = container.scrollHeight;
  }
};

const formatTime = (date: Date) => {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 500px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.chat-header {
  padding: 1rem;
  background: #4a90e2;
  color: white;
  border-bottom: 1px solid #e0e0e0;
}

.chat-header h2 {
  margin: 0;
  font-size: 1.125rem;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.message {
  display: flex;
  margin-bottom: 0.5rem;
}

.message.user {
  justify-content: flex-end;
}

.message.bot {
  justify-content: flex-start;
}

.message-content {
  max-width: 70%;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  word-wrap: break-word;
}

.message.user .message-content {
  background: #4a90e2;
  color: white;
}

.message.bot .message-content {
  background: #f0f0f0;
  color: #333;
}

.message-time {
  display: block;
  font-size: 0.7rem;
  margin-top: 0.25rem;
  opacity: 0.7;
}

.chat-input-area {
  display: flex;
  gap: 0.5rem;
  padding: 1rem;
  border-top: 1px solid #e0e0e0;
  background: #fafafa;
}

.chat-input {
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 0.875rem;
  font-family: inherit;
}

.chat-input:focus {
  outline: none;
  border-color: #4a90e2;
}

.send-btn {
  padding: 0.75rem 1.5rem;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s ease;
}

.send-btn:hover {
  background: #357abd;
}
</style>
