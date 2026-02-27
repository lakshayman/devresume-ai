import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { fetchGitHubData } from "@/lib/github";
import { generateResume } from "@/lib/openai";
import { getSupabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
    try {
        // 1. Authenticate
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ error: "Unauthorized. Please sign in." }, { status: 401 });
        }
        const userEmail = session.user.email;

        // 2. Parse body
        const body = await req.json();
        const { githubUsername, targetRole, experienceLevel, linkedinInput, xInput } = body;

        if (!githubUsername || !targetRole || !experienceLevel) {
            return NextResponse.json(
                { error: "GitHub username, target role, and experience level are required." },
                { status: 400 }
            );
        }

        // 3. Rate limit check — 1 resume per day
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const { data: existingResumes } = await getSupabase()
            .from("resumes")
            .select("id")
            .eq("user_email", userEmail)
            .gte("created_at", today.toISOString());

        if (existingResumes && existingResumes.length > 0) {
            return NextResponse.json(
                { error: "You've already generated a resume today. Come back tomorrow!" },
                { status: 429 }
            );
        }

        // 4. Fetch GitHub data
        const githubData = await fetchGitHubData(githubUsername);

        // 5. Generate resume via AI
        const result = await generateResume({
            githubData,
            targetRole,
            experienceLevel,
            linkedinInput,
            xInput,
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (getSupabase().from("resumes") as any).insert({
            user_email: userEmail,
            github_username: githubUsername,
            target_role: targetRole,
            experience_level: experienceLevel,
            linkedin_input: linkedinInput || null,
            x_input: xInput || null,
            ats_score: result.atsScore,
            generated_resume: result.resumeMarkdown,
            improvements: JSON.stringify(result.improvements),
            linkedin_summary: result.linkedinSummary,
        });

        return NextResponse.json(result);
    } catch (error: unknown) {
        console.error("Generate API error:", error);
        const message = error instanceof Error ? error.message : "An unexpected error occurred.";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
