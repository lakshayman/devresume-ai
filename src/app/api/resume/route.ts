import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getSupabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // Fetch the most recent resume for this user
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { data, error } = await (getSupabase()
            .from("resumes")
            .select("*")
            .eq("user_email", session.user.email)
            .order("created_at", { ascending: false })
            .limit(1) as any);

        if (error) {
            console.error("Supabase fetch error:", error);
            return NextResponse.json({ resume: null });
        }

        if (!data || data.length === 0) {
            return NextResponse.json({ resume: null });
        }

        const row = data[0];

        let improvements: string[] = [];
        try {
            improvements = row.improvements ? JSON.parse(row.improvements) : [];
        } catch { /* ignore parse errors */ }

        return NextResponse.json({
            resume: {
                resumeMarkdown: row.generated_resume,
                atsScore: row.ats_score,
                improvements,
                linkedinSummary: row.linkedin_summary || "",
                githubUsername: row.github_username,
                targetRole: row.target_role,
                createdAt: row.created_at,
            },
        });
    } catch (error) {
        console.error("Resume fetch error:", error);
        return NextResponse.json({ resume: null });
    }
}
