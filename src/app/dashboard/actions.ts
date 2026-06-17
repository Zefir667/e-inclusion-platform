"use server"

import { createClient } from "@/utils/supabase/server"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

export async function addMaterialAction(formData: FormData) {
  const title = formData.get("title") as string
  const content = formData.get("content") as string
  const type = formData.get("type") as string

  if (!title || !content || !type) {
    return redirect("/dashboard?error=Все поля формы обязательны для заполнения")
  }

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  // Verify auth session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return redirect("/login")
  }

  // Attempt database insert
  // Supabase RLS will enforce that only admin can insert!
  const { error } = await supabase
    .from("materials")
    .insert({
      title,
      content,
      type,
    })

  if (error) {
    return redirect(`/dashboard?error=${encodeURIComponent(error.message)}`)
  }

  // Revalidate cache to show the newly added material instantly
  revalidatePath("/dashboard")
  return redirect("/dashboard?message=Материал успешно добавлен в базу данных")
}
