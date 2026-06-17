import { createClient } from "@/utils/supabase/server"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import DashboardStats from "@/components/DashboardStats"
import DashboardContent from "@/components/DashboardContent"
import DashboardGreeting from "@/components/DashboardGreeting"
import OnboardingRedirect from "@/components/OnboardingRedirect"

export const metadata = {
  title: "Кабинет | E-Inclusion",
}

export default async function DashboardPage() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return redirect("/login?next=/dashboard")
  }

  // Get profile name
  const { data: profile } = await supabase
    .from("users")
    .select("full_name")
    .eq("id", user.id)
    .single()

  const firstName = user.user_metadata?.full_name 
    ? user.user_metadata.full_name.split(' ')[0] 
    : profile?.full_name 
      ? profile.full_name.split(' ')[0] 
      : null

  return (
    <div className="py-10 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-10 animate-fade-in-up">
      <OnboardingRedirect />
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <DashboardGreeting firstName={firstName} />
        
        <DashboardStats />
      </div>

      <DashboardContent />
    </div>
  )
}
