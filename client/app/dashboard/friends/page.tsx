"use client"

import { useState, type FormEvent } from "react"
import { SearchIcon, SendIcon, CheckIcon, XIcon, ClockIcon } from "lucide-react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { api, endpoints } from "@/lib/api"

interface SearchResult {
  email: string
  firstName: string
  lastName: string
  status: "none" | "pending" | "sent"
}

interface FriendRequest {
  id: string
  email: string
  firstName: string
  lastName: string
}

export default function Page() {
  const [email, setEmail] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState<string | null>(null)
  const [pendingRequests, setPendingRequests] = useState<FriendRequest[]>([])

  async function handleSearch(e: FormEvent) {
    e.preventDefault()
    if (!email.trim()) return

    setSearching(true)
    setSearchError(null)
    setResults([])

    try {
      const data = await api.get<SearchResult[]>(
        `${endpoints.friends.search}?email=${encodeURIComponent(email.trim())}`
      )
      setResults(data)
      if (data.length === 0) {
        setSearchError("No users found with that email.")
      }
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : "Search failed")
    } finally {
      setSearching(false)
    }
  }

  async function handleSendRequest(userEmail: string) {
    try {
      await api.post(endpoints.friends.request, { email: userEmail })
      setResults((prev) =>
        prev.map((r) => (r.email === userEmail ? { ...r, status: "sent" as const } : r))
      )
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : "Failed to send request")
    }
  }

  async function handleAccept(requestId: string) {
    try {
      await api.post(endpoints.friends.accept, { requestId })
      setPendingRequests((prev) => prev.filter((r) => r.id !== requestId))
    } catch {
      // TODO: show error
    }
  }

  async function handleReject(requestId: string) {
    try {
      await api.post(endpoints.friends.reject, { requestId })
      setPendingRequests((prev) => prev.filter((r) => r.id !== requestId))
    } catch {
      // TODO: show error
    }
  }

  return (
    <div className="flex h-svh flex-col">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 data-vertical:h-4" />
        <span className="text-sm font-medium">Add Friends</span>
      </header>

      <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-6">
        <Card className="mx-auto w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Send a Friend Request</CardTitle>
            <CardDescription>
              Search for users by their email address and send them a friend request.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative flex-1">
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address..."
                  type="email"
                  className="pl-9"
                />
              </div>
              <Button type="submit" disabled={searching || !email.trim()}>
                {searching ? "Searching..." : "Search"}
              </Button>
            </form>

            {searchError && (
              <p className="text-sm text-muted-foreground">{searchError}</p>
            )}

            {results.length > 0 && (
              <div className="space-y-2">
                {results.map((user) => (
                  <div
                    key={user.email}
                    className="flex items-center gap-3 rounded-lg border p-3"
                  >
                    <Avatar>
                      <AvatarFallback>
                        {user.firstName[0]}{user.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-medium">
                        {user.firstName} {user.lastName}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {user.email}
                      </span>
                    </div>
                    {user.status === "sent" || user.status === "pending" ? (
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <ClockIcon className="size-3" />
                        Request sent
                      </span>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleSendRequest(user.email)}
                      >
                        <SendIcon className="mr-1 size-3" />
                        Add Friend
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {pendingRequests.length > 0 && (
          <Card className="mx-auto w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Pending Requests</CardTitle>
              <CardDescription>
                People who want to connect with you.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {pendingRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-center gap-3 rounded-lg border p-3"
                >
                  <Avatar>
                    <AvatarFallback>
                      {request.firstName[0]}{request.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-medium">
                      {request.firstName} {request.lastName}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {request.email}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleAccept(request.id)}
                    >
                      <CheckIcon className="mr-1 size-3" />
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleReject(request.id)}
                    >
                      <XIcon className="mr-1 size-3" />
                      Decline
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
