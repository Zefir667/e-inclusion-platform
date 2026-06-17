import { createClient } from "@/utils/supabase/server"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import ProfileContent from "@/components/ProfileContent"

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>
}) {
  const params = await searchParams;
  const error = params.error;
  const message = params.message;

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  // Double check authorization on the server side
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return redirect("/login")
  }

  // Fetch full profile from public.users table (optional)
  const { data: profile } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single()

  // Use auth metadata as source of truth for name
  const fullName = user.user_metadata?.full_name || profile?.full_name || "Не указано"
  const role = profile?.role || "user"
  const isAdmin = role === "admin"

  return (
    <ProfileContent
      user={user}
      fullName={fullName}
      role={role}
      isAdmin={isAdmin}
      error={error}
      message={message}
    />
  )
}
