import { Outlet } from "react-router-dom"
import { Sidebar } from "../layout/sidebar"
import { Navbar } from "../layout/navbar"

export function DashboardLayout() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
