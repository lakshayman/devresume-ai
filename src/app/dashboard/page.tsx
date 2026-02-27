"use client";

import { useState, useEffect } from "react";
import { signOut, useSession } from "next-auth/react";
import ReactMarkdown from "react-markdown";
import {
    Sparkles,
    Github,
    Linkedin,
    Twitter,
    Loader2,
    Copy,
    Check,
    LogOut,
    RefreshCw,
    AlertCircle,
    TrendingUp,
    Lightbulb,
    FileText,
    Download,
} from "lucide-react";

interface ResumeResult {
    resumeMarkdown: string;
    atsScore: number;
    improvements: string[];
    linkedinSummary: string;
}

export default function DashboardPage() {
    const { data: session } = useSession();
    const [githubUsername, setGithubUsername] = useState("");
    const [targetRole, setTargetRole] = useState("");
    const [experienceLevel, setExperienceLevel] = useState("Student");
    const [linkedinInput, setLinkedinInput] = useState("");
    const [xInput, setXInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [error, setError] = useState("");
    const [result, setResult] = useState<ResumeResult | null>(null);
    const [copied, setCopied] = useState(false);

    // Fetch stored resume on mount
    useEffect(() => {
        async function fetchStoredResume() {
            try {
                const res = await fetch("/api/resume");
                const data = await res.json();
                if (data.resume) {
                    setResult(data.resume);
                    return; // Success, no need for fallback
                }
            } catch {
                // Silently fail API, fall through to localStorage
            }

            // Fallback to localStorage
            try {
                const localData = localStorage.getItem("devresume_fallback");
                if (localData) {
                    const parsed = JSON.parse(localData);
                    // Match the shape of data from the API or from result state
                    if (parsed.resume) setResult(parsed.resume);
                    else if (parsed.resumeMarkdown) setResult(parsed);
                }
            } catch {
                // Ignore
            } finally {
                setInitialLoading(false);
            }
        }
        fetchStoredResume();
    }, []);

    const handleGenerate = async () => {
        if (!githubUsername || !targetRole) {
            setError("Please fill in GitHub username and target role.");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    githubUsername,
                    targetRole,
                    experienceLevel,
                    linkedinInput,
                    xInput,
                }),
            });

            const data = await res.json();

            // If the error is a timeout from Supabase, but the data has the resume, we still succeed locally
            if (!res.ok && !data.resumeMarkdown) {
                throw new Error(data.error || "Something went wrong.");
            }

            // Save to localStorage as a fallback
            try {
                localStorage.setItem("devresume_fallback", JSON.stringify(data));
            } catch (e) {
                // Ignore localStorage errors
            }

            setResult(data);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "An unexpected error occurred.");
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = async () => {
        if (result?.resumeMarkdown) {
            await navigator.clipboard.writeText(result.resumeMarkdown);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-green-400";
        if (score >= 60) return "text-yellow-400";
        return "text-red-400";
    };

    const getScoreGradient = (score: number) => {
        if (score >= 80) return "from-green-500 to-emerald-500";
        if (score >= 60) return "from-yellow-500 to-orange-500";
        return "from-red-500 to-pink-500";
    };

    const handleDownloadPDF = async () => {
        const element = document.getElementById("resume-content");
        if (!element) return;

        // Dynamically import html2pdf to avoid Server-Side Rendering (SSR) issues
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const html2pdf = (await import("html2pdf.js" as any)).default;

        const opt = {
            margin: [15, 15, 15, 15] as [number, number, number, number],
            filename: `${githubUsername || 'dev'}_resume.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save();
    };

    return (
        <div className="min-h-screen bg-grid relative">
            {/* Background effects */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <header className="relative z-10 border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold gradient-text">DevResume AI</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-400 hidden sm:block">
                            {session?.user?.name}
                        </span>
                        {session?.user?.image && (
                            <img
                                src={session.user.image}
                                alt=""
                                className="w-8 h-8 rounded-full ring-2 ring-purple-500/30"
                            />
                        )}
                        <button
                            onClick={() => signOut({ callbackUrl: "/" })}
                            className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                            title="Sign out"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative z-10 max-w-7xl mx-auto px-6 py-10">
                {initialLoading ? (
                    /* ─── INITIAL LOADING ─── */
                    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-purple-400 mb-4" />
                        <p className="text-gray-400 text-sm">Loading your resume...</p>
                    </div>
                ) : !result ? (
                    /* ─── FORM STATE ─── */
                    <div className="max-w-2xl mx-auto">
                        <h1 className="text-3xl font-bold mb-2">
                            Generate Your <span className="gradient-text">AI Resume</span>
                        </h1>
                        <p className="text-gray-400 mb-8">
                            Enter your details below and let AI craft an ATS-optimized resume from your
                            developer footprint.
                        </p>

                        {error && (
                            <div className="mb-6 flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 text-sm">
                                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                {error}
                            </div>
                        )}

                        <div className="space-y-5">
                            {/* GitHub Username */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                                    <Github className="w-4 h-4" /> GitHub Username *
                                </label>
                                <input
                                    type="text"
                                    value={githubUsername}
                                    onChange={(e) => setGithubUsername(e.target.value)}
                                    placeholder="e.g. torvalds"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                                />
                            </div>

                            {/* Target Role */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                                    <TrendingUp className="w-4 h-4" /> Target Role *
                                </label>
                                <input
                                    type="text"
                                    value={targetRole}
                                    onChange={(e) => setTargetRole(e.target.value)}
                                    placeholder="e.g. Senior Frontend Developer"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                                />
                            </div>

                            {/* Experience Level */}
                            <div>
                                <label className="text-sm font-medium mb-2 text-gray-300 block">
                                    Experience Level *
                                </label>
                                <div className="grid grid-cols-4 gap-2">
                                    {["Student", "Junior", "Mid", "Senior"].map((level) => (
                                        <button
                                            key={level}
                                            onClick={() => setExperienceLevel(level)}
                                            className={`py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${experienceLevel === level
                                                ? "bg-purple-500/20 border border-purple-500/50 text-purple-300"
                                                : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10"
                                                }`}
                                        >
                                            {level}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* LinkedIn Input */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                                    <Linkedin className="w-4 h-4" /> LinkedIn Headline / About{" "}
                                    <span className="text-gray-500">(optional)</span>
                                </label>
                                <textarea
                                    value={linkedinInput}
                                    onChange={(e) => setLinkedinInput(e.target.value)}
                                    placeholder="Paste your LinkedIn headline or about section..."
                                    rows={3}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all resize-none"
                                />
                            </div>

                            {/* X Input */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                                    <Twitter className="w-4 h-4" /> X (Twitter) Bio{" "}
                                    <span className="text-gray-500">(optional)</span>
                                </label>
                                <input
                                    type="text"
                                    value={xInput}
                                    onChange={(e) => setXInput(e.target.value)}
                                    placeholder="Paste your X bio..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                                />
                            </div>

                            {/* Generate Button */}
                            <button
                                onClick={handleGenerate}
                                disabled={loading}
                                className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer glow"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Analyzing your profile...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-5 h-5" />
                                        Generate Resume
                                    </>
                                )}
                            </button>

                            <p className="text-center text-gray-500 text-xs">
                                ⚡ Limited to 1 generation per day · Powered by AI
                            </p>
                        </div>
                    </div>
                ) : (
                    /* ─── RESULT STATE ─── */
                    <div className="space-y-8">
                        {/* Action Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <h1 className="text-2xl font-bold">
                                Your <span className="gradient-text">AI Resume</span>
                            </h1>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={handleCopy}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-all cursor-pointer"
                                >
                                    {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                                    {copied ? "Copied!" : "Copy"}
                                </button>
                                <button
                                    onClick={handleDownloadPDF}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-500/20 border border-purple-500/50 text-purple-300 text-sm hover:bg-purple-500/30 transition-all cursor-pointer"
                                >
                                    <Download className="w-4 h-4" />
                                    Download PDF
                                </button>
                                <button
                                    onClick={() => setResult(null)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-all cursor-pointer"
                                >
                                    <RefreshCw className="w-4 h-4" />
                                    New Resume
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* ATS Score Card */}
                            <div className="glass-card p-6 text-center">
                                <h3 className="text-sm font-medium text-gray-400 mb-4 flex items-center justify-center gap-2">
                                    <TrendingUp className="w-4 h-4" /> ATS Score
                                </h3>
                                <div className="relative w-32 h-32 mx-auto mb-4">
                                    <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                                        <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                                        <circle
                                            cx="60"
                                            cy="60"
                                            r="52"
                                            fill="none"
                                            stroke="url(#scoreGradient)"
                                            strokeWidth="10"
                                            strokeLinecap="round"
                                            strokeDasharray={`${(result.atsScore / 100) * 327} 327`}
                                        />
                                        <defs>
                                            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor={result.atsScore >= 80 ? "#22c55e" : result.atsScore >= 60 ? "#eab308" : "#ef4444"} />
                                                <stop offset="100%" stopColor={result.atsScore >= 80 ? "#10b981" : result.atsScore >= 60 ? "#f97316" : "#ec4899"} />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className={`text-4xl font-bold ${getScoreColor(result.atsScore)}`}>
                                            {result.atsScore}
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getScoreGradient(result.atsScore)} bg-opacity-20`}
                                >
                                    {result.atsScore >= 80 ? "Excellent" : result.atsScore >= 60 ? "Good" : "Needs Work"}
                                </div>
                            </div>

                            {/* Improvements Card */}
                            <div className="glass-card p-6">
                                <h3 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
                                    <Lightbulb className="w-4 h-4" /> Suggestions to Improve
                                </h3>
                                <ul className="space-y-3">
                                    {result.improvements.map((tip, i) => (
                                        <li key={i} className="flex gap-2 text-sm text-gray-300">
                                            <span className="text-purple-400 font-bold mt-0.5">{i + 1}.</span>
                                            <span>{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* LinkedIn Summary Card */}
                            <div className="glass-card p-6">
                                <h3 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
                                    <Linkedin className="w-4 h-4" /> LinkedIn Summary
                                </h3>
                                <p className="text-sm text-gray-300 leading-relaxed">
                                    {result.linkedinSummary}
                                </p>
                                <button
                                    onClick={async () => {
                                        await navigator.clipboard.writeText(result.linkedinSummary);
                                    }}
                                    className="mt-4 text-xs text-purple-400 hover:text-purple-300 transition-colors cursor-pointer"
                                >
                                    Copy to clipboard →
                                </button>
                            </div>
                        </div>

                        {/* Resume Preview */}
                        <div className="glass-card p-8">
                            <h3 className="text-sm font-medium text-gray-400 mb-6 flex items-center gap-2">
                                <FileText className="w-4 h-4" /> Generated Resume
                            </h3>
                            <div id="resume-content" className="resume-content prose prose-invert max-w-none">
                                <ReactMarkdown>{result.resumeMarkdown}</ReactMarkdown>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
