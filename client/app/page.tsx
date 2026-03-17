import Link from "next/link"
import { MessageSquareIcon, ShieldCheckIcon, ZapIcon, UsersIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const features = [
  {
    icon: ZapIcon,
    title: "Real-time Messaging",
    description: "Instant delivery with live typing indicators so conversations feel natural.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Secure & Private",
    description: "Your messages are protected with end-to-end encryption by default.",
  },
  {
    icon: UsersIcon,
    title: "Group Chats",
    description: "Create groups with friends, teams, or communities — no limits.",
  },
]

const chatPreview = [
  { sender: "Alice", initials: "AJ", message: "Hey! Are you coming to the standup?", time: "10:30 AM", side: "left" as const },
  { sender: "You", initials: "YO", message: "Yeah, give me 5 minutes!", time: "10:31 AM", side: "right" as const },
  { sender: "Alice", initials: "AJ", message: "No worries, take your time 😊", time: "10:31 AM", side: "left" as const },
]

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-16 items-center justify-between border-b px-6 md:px-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <MessageSquareIcon className="size-4" />
          </div>
          <span className="text-lg font-semibold">Chat</span>
        </Link>
        <nav className="flex items-center gap-3">
          <Button variant="ghost" asChild>
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex flex-1 flex-col">
        {/* Hero */}
        <section className="flex flex-col items-center gap-8 px-6 pt-24 pb-16 text-center md:pt-32 md:pb-24">
          <div className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground">
            <ZapIcon className="size-3.5" />
            Fast, secure, and built for teams
          </div>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Where conversations
            <br />
            <span className="text-primary">come alive</span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            A modern chat experience designed for speed, simplicity, and connection. 
            Talk to friends, collaborate with teams, and stay in the loop — all in one place.
          </p>
          <div className="flex gap-3">
            <Button size="lg" asChild>
              <Link href="/register">Start Chatting</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Log in</Link>
            </Button>
          </div>
        </section>

        {/* Chat Preview */}
        <section className="flex justify-center px-6 pb-16 md:pb-24">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border bg-card shadow-lg">
            <div className="flex items-center gap-3 border-b px-5 py-3">
              <Avatar size="sm">
                <AvatarFallback>AJ</AvatarFallback>
              </Avatar>
              <div className="leading-tight">
                <p className="text-sm font-medium">Alice Johnson</p>
                <p className="text-xs text-muted-foreground">Online</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 p-5">
              {chatPreview.map((msg, i) => (
                <div key={i} className={`flex ${msg.side === "right" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex max-w-[75%] items-end gap-2 ${msg.side === "right" ? "flex-row-reverse" : ""}`}>
                    {msg.side === "left" && (
                      <Avatar size="sm">
                        <AvatarFallback>{msg.initials}</AvatarFallback>
                      </Avatar>
                    )}
                    <div>
                      <div
                        className={`rounded-2xl px-4 py-2 text-sm ${
                          msg.side === "right"
                            ? "rounded-br-sm bg-primary text-primary-foreground"
                            : "rounded-bl-sm bg-muted"
                        }`}
                      >
                        {msg.message}
                      </div>
                      <p className={`mt-1 px-1 text-[10px] text-muted-foreground ${msg.side === "right" ? "text-right" : ""}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t px-5 py-3">
              <div className="flex-1 rounded-lg border bg-background px-4 py-2 text-sm text-muted-foreground">
                Type a message...
              </div>
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <MessageSquareIcon className="size-4" />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t bg-muted/30 px-6 py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-12 text-center text-2xl font-bold md:text-3xl">
              Everything you need to stay connected
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="flex flex-col items-center gap-3 text-center">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="size-6" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="flex flex-col items-center gap-6 px-6 py-16 text-center md:py-24">
          <h2 className="text-2xl font-bold md:text-3xl">Ready to get started?</h2>
          <p className="max-w-md text-muted-foreground">
            Join thousands of users already chatting. Create your free account in seconds.
          </p>
          <Button size="lg" asChild>
            <Link href="/register">Create Free Account</Link>
          </Button>
        </section>
      </main>

      <footer className="border-t px-6 py-6 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Chat. All rights reserved.
      </footer>
    </div>
  )
}
