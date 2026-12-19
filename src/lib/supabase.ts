import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SAMPLE, type Property } from "./data";

// Keys come from Vercel env vars. While absent the site runs on sample data;
// once connected, an empty database shows an honest empty state (no samples).
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabase: SupabaseClient | null = url && anon ? createClient(url, anon) : null;
export const cloudinary = {
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "",
  uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "",
};

export async function getProperties(allStatuses = false): Promise<Property[]> {
  if (!supabase) return allStatuses ? SAMPLE : SAMPLE.filter((p) => p.status === "available");
  let q = supabase.from("properties").select("*").order("created_at", { ascending: false });
  if (!allStatuses) q = q.eq("status", "available");
  const { data, error } = await q;
  if (error) return [];
  return (data ?? []) as Property[];
}
export async function getProperty(slug: string): Promise<Property | null> {
  const all = await getProperties();
  return all.find((p) => p.slug === slug) ?? null;
}
