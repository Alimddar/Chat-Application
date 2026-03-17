"use client"

import { useState } from "react"
import { PhoneIcon, VideoIcon, MoreVerticalIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ChatMessage, type Message } from "@/components/chat-message"
import { ChatInput } from "@/components/chat-input"

const initialMessages: Message[] = [
  {
    id: "1",
    content: "Hey! How's the project going?",
    sender: "other",
    senderName: "Alice Johnson",
    timestamp: "10:30 AM",
  },
  {
    id: "2",
    content: "Going well! Just finished the auth flow. Working on the chat UI now.",
    sender: "me",
    senderName: "Me",
    timestamp: "10:32 AM",
  },
  {
    id: "3",
    content: "That's awesome! Can't wait to see it.",
    sender: "other",
    senderName: "Alice Johnson",
    timestamp: "10:33 AM",
  },
  {
    id: "4",
    content: "I'll share a preview later today.",
    sender: "me",
    senderName: "Me",
    timestamp: "10:34 AM",
  },
  {
    id: "5",
    content: "Sounds good! Let me know if you need any help with the backend.",
    sender: "other",
    senderName: "Alice Johnson",
    timestamp: "10:35 AM",
  },
]

export default function Page() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)

  function handleSend(content: string) {
    const newMessage: Message = {
      id: String(Date.now()),
      content,
      sender: "me",
      senderName: "Me",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }
    setMessages((prev) => [...prev, newMessage])
  }

  return (
    <div className="flex h-svh flex-col">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 data-vertical:h-4" />
        <Avatar size="sm">
          <AvatarImage src="" alt="Alice Johnson" />
          <AvatarFallback>AJ</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col leading-tight">
          <span className="truncate text-sm font-medium">Alice Johnson</span>
          <span className="text-xs text-muted-foreground">Online</span>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="icon">
            <PhoneIcon className="size-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <VideoIcon className="size-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreVerticalIcon className="size-4" />
          </Button>
        </div>
      </header>

      <div className="flex flex-1 flex-col-reverse overflow-y-auto p-4">
        <div className="flex flex-col gap-4">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </div>
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  )
}
