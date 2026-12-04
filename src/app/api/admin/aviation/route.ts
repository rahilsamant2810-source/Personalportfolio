import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase";

const TABLE = "aviation_interests";

export async function GET() {
  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase.from(TABLE).select("*").order("order", { ascending: true });
    if (error) throw error;
    return NextResponse.json({ data: data || [] });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch aviation interests" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase.from(TABLE).insert({ ...body, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }).select().single();
    if (error) throw error;
    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create aviation interest" }, { status: 500 });
  }
}