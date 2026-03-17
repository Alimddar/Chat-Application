import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { UserProfile } from "@/components/user-profile"

export default function Page() {
  return (
    <div className="flex h-svh flex-col">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 data-vertical:h-4" />
        <span className="text-sm font-medium">Profile</span>
      </header>
      <div className="flex flex-1 flex-col overflow-y-auto p-6">
        <UserProfile />
      </div>
    </div>
  )
}
