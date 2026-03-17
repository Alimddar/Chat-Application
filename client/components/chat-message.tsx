import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export interface Message {
  id: string
  content: string
  sender: "me" | "other"
  senderName: string
  avatar?: string
  timestamp: string
}

export function ChatMessage({ message }: { message: Message }) {
  const isMe = message.sender === "me"

  return (
    <div className={cn("flex items-end gap-2", isMe && "flex-row-reverse")}>
      {!isMe && (
        <Avatar size="sm">
          <AvatarImage src={message.avatar} alt={message.senderName} />
          <AvatarFallback>
            {message.senderName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </AvatarFallback>
        </Avatar>
      )}
      <div className={cn("flex max-w-[70%] flex-col gap-1", isMe && "items-end")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-2 text-sm",
            isMe
              ? "rounded-br-sm bg-primary text-primary-foreground"
              : "rounded-bl-sm bg-muted text-foreground"
          )}
        >
          {message.content}
        </div>
        <span className="px-1 text-[10px] text-muted-foreground">{message.timestamp}</span>
      </div>
    </div>
  )
}
