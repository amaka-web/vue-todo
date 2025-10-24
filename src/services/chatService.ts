import type { ChatMessage } from "../types"
import { saveChatMessage, getChatMessages } from "./storage"

const responses = [
  "That's great! Keep up the good work.",
  "You're doing amazing! 🎉",
  "I'm here to help you stay organized.",
  "Remember to take breaks while working on your tasks.",
  "Your productivity is impressive!",
  "Let me know if you need any help with your todos.",
]

export const sendMessage = async (text: string): Promise<ChatMessage> => {
  const userMessage: ChatMessage = {
    id: crypto.randomUUID(),
    text,
    timestamp: new Date(),
    sender: "user",
  }

  await saveChatMessage(userMessage)

  // Simulate bot response
  const botMessage: ChatMessage = {
    id: crypto.randomUUID(),
    text: responses[Math.floor(Math.random() * responses.length)] || "Default response",
    timestamp: new Date(),
    sender: "bot",
  }

  await saveChatMessage(botMessage)

  return botMessage
}

export const fetchChatHistory = async (): Promise<ChatMessage[]> => {
  return getChatMessages()
}
