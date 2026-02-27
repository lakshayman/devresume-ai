import OpenAI from "openai";
import { GitHubData } from "./github";

function getOpenAIClient() {
    return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export interface ResumeInput {
    githubData: GitHubData;
    targetRole: string;
    experienceLevel: string;
    linkedinInput?: string;
    xInput?: string;
}

export interface ResumeOutput {
    resumeMarkdown: string;
    atsScore: number;
    improvements: string[];
    linkedinSummary: string;
}

export async function generateResume(input: ResumeInput): Promise<ResumeOutput> {
    const { githubData, targetRole, experienceLevel, linkedinInput, xInput } = input;

    const repoSummaries = githubData.repos
        .map(
            (r) =>
                `• ${r.name} (⭐${r.stargazers_count}, ${r.language || "N/A"}): ${r.description || "No description"}`
        )
        .join("\n");

    const systemPrompt = `You are an expert technical recruiter and resume writer who specializes in creating ATS-optimized resumes for software engineering roles. You produce professional, impact-driven resumes that pass automated screening systems.

Your output MUST be valid JSON with these exact keys:
- "resumeMarkdown": A complete, professional resume in Markdown format
- "atsScore": An integer 0-100 rating how well this resume would score in an ATS for the target role
- "improvements": An array of 3-5 actionable improvement suggestions (strings)
- "linkedinSummary": A 2-3 sentence professional LinkedIn summary

Resume guidelines:
1. Use strong action verbs (Built, Designed, Optimized, Implemented, Architected)
2. Include measurable impact where possible (infer numbers from repo data like stars, forks)
3. Optimize keywords for the target role
4. Structure: Summary → Skills → Projects → Education (if applicable)
5. Keep it concise — one page worth of content
6. DO NOT fabricate experience. Only use data provided.`;

    const userPrompt = `Generate an ATS-optimized resume for the following developer:

**Target Role:** ${targetRole}
**Experience Level:** ${experienceLevel}

**GitHub Profile:**
- Username: ${githubData.user.login}
- Name: ${githubData.user.name || githubData.user.login}
- Bio: ${githubData.user.bio || "Not provided"}
- Location: ${githubData.user.location || "Not provided"}
- Public Repos: ${githubData.user.public_repos}
- Followers: ${githubData.user.followers}
- Total Stars: ${githubData.totalStars}
- Top Languages: ${githubData.topLanguages.join(", ")}

**Top Projects:**
${repoSummaries}

${linkedinInput ? `**LinkedIn Context:** ${linkedinInput}` : ""}
${xInput ? `**X/Twitter Context:** ${xInput}` : ""}

Generate the resume, ATS score, improvements, and LinkedIn summary. Return ONLY valid JSON.`;

    const completion = await getOpenAIClient().chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 3000,
        response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) throw new Error("No response from AI.");

    const parsed = JSON.parse(content);

    return {
        resumeMarkdown: parsed.resumeMarkdown || "",
        atsScore: typeof parsed.atsScore === "number" ? parsed.atsScore : 75,
        improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
        linkedinSummary: parsed.linkedinSummary || "",
    };
}
