import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export async function signIn(email: string, password: string) {
  if (!isSupabaseConfigured) return { error: null };
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signUp(email: string, password: string) {
  if (!isSupabaseConfigured) return { error: null };
  return supabase.auth.signUp({ email, password });
}

export async function sendPasswordReset(email: string) {
  if (!isSupabaseConfigured) return { error: null };
  return supabase.auth.resetPasswordForEmail(email);
}

export async function signOut() {
  if (!isSupabaseConfigured) return { error: null };
  return supabase.auth.signOut();
}
