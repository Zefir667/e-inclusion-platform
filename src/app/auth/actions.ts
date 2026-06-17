"use server"

import { createClient } from "@/utils/supabase/server"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const next = formData.get("next") as string || "/profile"

  if (!email || !password) {
    return redirect(`/login?error=Email and password are required&next=${encodeURIComponent(next)}`)
  }

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return redirect(`/login?error=${encodeURIComponent(error.message)}&next=${encodeURIComponent(next)}`)
  }

  return redirect(next)
}

export async function signupAction(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const fullName = formData.get("fullName") as string

  if (!email || !password) {
    return redirect("/register?error=Email and password are required")
  }

  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName || "",
      },
    },
  })

  if (error) {
    return redirect(`/register?error=${encodeURIComponent(error.message)}`)
  }

  // If a session is returned immediately (email confirmation disabled)
  if (data.session) {
    return redirect("/profile")
  }

  // Otherwise, email confirmation is active
  return redirect(`/login?message=${encodeURIComponent("Регистрация успешна! Пожалуйста, проверьте вашу почту для подтверждения или войдите в аккаунт.")}`)
}

export async function logoutAction() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  await supabase.auth.signOut()

  return redirect("/login")
}

export async function updateProfileAction(formData: FormData) {
  const fullName = formData.get("fullName") as string;
  const password = formData.get("password") as string;
  
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return redirect("/login");
  }

  // 1. Update full_name in auth meta data (most reliable)
  if (fullName) {
    const { error: authError } = await supabase.auth.updateUser({
      data: { full_name: fullName }
    });
      
    if (authError) {
      return redirect(`/profile?error=${encodeURIComponent("Ошибка обновления имени: " + authError.message)}`);
    }

    // Try to update public table as well, but ignore errors if table/RLS isn't ready
    await supabase.from("users").update({ full_name: fullName }).eq("id", user.id);
  }

  // 2. Update password if provided
  if (password && password.length >= 6) {
    const { error: pwdError } = await supabase.auth.updateUser({
      password: password
    });
    
    if (pwdError) {
      return redirect(`/profile?error=${encodeURIComponent("Ошибка обновления пароля: " + pwdError.message)}`);
    }
  }

  return redirect(`/profile?message=${encodeURIComponent("Профиль успешно обновлен!")}`);
}
