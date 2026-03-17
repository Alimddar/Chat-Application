"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { MessageSquareIcon, SearchIcon, SettingsIcon, UserIcon, LogOutIcon, UserPlusIcon } from "lucide-react"
import { removeToken } from "@/lib/auth"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const conversations = [
  {
    id: "1",
    name: "Alice Johnson",
    avatar: "",
    lastMessage: "Hey, are you free for a call?",
    time: "2m",
    unread: 2,
  },
  {
    id: "2",
    name: "Bob Smith",
    avatar: "",
    lastMessage: "The project is looking great!",
    time: "15m",
    unread: 0,
  },
  {
    id: "3",
    name: "Team Design",
    avatar: "",
    lastMessage: "Sara: I pushed the new mockups",
    time: "1h",
    unread: 5,
  },
  {
    id: "4",
    name: "Charlie Park",
    avatar: "",
    lastMessage: "Thanks for the help!",
    time: "3h",
    unread: 0,
  },
  {
    id: "5",
    name: "Dev Group",
    avatar: "",
    lastMessage: "Mike: Deployment is done",
    time: "5h",
    unread: 0,
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const router = useRouter()
  const [search, setSearch] = React.useState("")

  function handleLogout() {
    removeToken()
    router.push("/login")
  }

  const filtered = conversations.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Sidebar {...props}>
      <SidebarHeader className="gap-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <MessageSquareIcon className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Chat</span>
                  <span className="text-xs text-muted-foreground">Messages</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <form onSubmit={(e) => e.preventDefault()}>
          <SidebarGroup className="py-0">
            <SidebarGroupContent className="relative">
              <Label htmlFor="search" className="sr-only">Search</Label>
              <SidebarInput
                id="search"
                placeholder="Search conversations..."
                className="pl-8"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
            </SidebarGroupContent>
          </SidebarGroup>
        </form>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Conversations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filtered.map((conversation) => (
                <SidebarMenuItem key={conversation.id}>
                  <SidebarMenuButton className="h-auto py-2" asChild>
                    <Link href={`/dashboard?chat=${conversation.id}`}>
                      <Avatar size="default">
                        <AvatarImage src={conversation.avatar} alt={conversation.name} />
                        <AvatarFallback>
                          {conversation.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-center justify-between">
                          <span className="truncate text-sm font-medium">{conversation.name}</span>
                          <span className="shrink-0 text-xs text-muted-foreground">{conversation.time}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="truncate text-xs text-muted-foreground">{conversation.lastMessage}</span>
                          {conversation.unread > 0 && (
                            <span className="ml-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                              {conversation.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg">
                  <Avatar size="default">
                    <AvatarImage src="" alt="User" />
                    <AvatarFallback>AC</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-0.5 leading-none">
                    <span className="font-medium">Alex Chen</span>
                    <span className="text-xs text-muted-foreground">alex@example.com</span>
                  </div>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width)"
                align="start"
                side="top"
              >
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile">
                    <UserIcon className="mr-2 size-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/friends">
                    <UserPlusIcon className="mr-2 size-4" />
                    Add Friends
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <SettingsIcon className="mr-2 size-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOutIcon className="mr-2 size-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
