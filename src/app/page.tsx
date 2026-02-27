"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import {
  Sparkles,
  Github,
  Linkedin,
  Twitter,
  Zap,
  Shield,
  BarChart3,
  FileText,
  ArrowRight,
  Code2,
  Brain,
  Target,
  ChevronDown,
} from "lucide-react";

/* ── Fade-in wrapper ── */
function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Floating code snippet (decorative) ── */
function FloatingCode({ text, className }: { text: string; className?: string }) {
  return (
    <motion.div
      className={`absolute font-mono text-xs text-purple-400/40 pointer-events-none select-none ${className}`}
      animate={{ y: [0, -15, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      {text}
    </motion.div>
  );
}

export default function LandingPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  /* Cinematic scroll section */
  const cinematicRef = useRef(null);
  const { scrollYProgress: cinematicProgress } = useScroll({
    target: cinematicRef,
    offset: ["start end", "end start"],
  });
  const codeX = useTransform(cinematicProgress, [0, 0.5], [-200, 0]);
  const resumeX = useTransform(cinematicProgress, [0, 0.5], [200, 0]);
  const arrowScale = useTransform(cinematicProgress, [0.2, 0.5], [0, 1]);

  return (
    <div className="relative overflow-hidden">
      {/* ──────────── NAV ──────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#050510]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">DevResume AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="hidden sm:inline-flex text-sm text-gray-400 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/login"
              className="px-5 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* ──────────── HERO ──────────── */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 bg-grid"
      >
        {/* Background glow orbs */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Floating code snippets */}
        <FloatingCode text="const repos = await fetch()" className="top-32 left-[10%]" />
        <FloatingCode text="{ atsScore: 92 }" className="top-48 right-[12%]" />
        <FloatingCode text="skills: ['React', 'Node']" className="bottom-40 left-[15%]" />
        <FloatingCode text="export default resume;" className="bottom-52 right-[10%]" />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-purple-500/10 border border-purple-500/20 text-purple-300">
            <Zap className="w-3 h-3" /> Built in One Night · AI-Powered
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold max-w-4xl leading-tight mb-6"
        >
          Turn Your{" "}
          <span className="gradient-text">GitHub</span>
          <br />
          Into a Job-Winning{" "}
          <span className="gradient-text">Resume</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed"
        >
          AI analyzes your code, projects, and contributions — combined with your
          LinkedIn & X presence — to generate an{" "}
          <strong className="text-white">ATS-optimized resume</strong> in seconds.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/login"
            className="group px-8 py-4 rounded-2xl font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all duration-300 flex items-center gap-2 glow"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#how-it-works"
            className="px-8 py-4 rounded-2xl font-semibold bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
          >
            See How It Works
            <ChevronDown className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 flex items-center gap-6 text-gray-500 text-sm"
        >
          <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> Free to use</span>
          <span>·</span>
          <span className="flex items-center gap-1"><Zap className="w-4 h-4" /> 30-second generation</span>
          <span>·</span>
          <span>No credit card</span>
        </motion.div>

        {/* Scroll chevron */}
        <motion.div
          className="absolute bottom-10"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-gray-500" />
        </motion.div>
      </motion.section>

      {/* ──────────── CINEMATIC SECTION (Code → Resume) ──────────── */}
      <section
        ref={cinematicRef}
        className="relative py-32 px-6 overflow-hidden"
        id="how-it-works"
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              From <span className="gradient-text">Code</span> to{" "}
              <span className="gradient-text">Career</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Watch your developer footprint transform into a polished, recruiter-ready resume.
            </p>
          </FadeIn>

          <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            {/* Code side */}
            <motion.div
              style={{ x: codeX }}
              className="glass-card p-6 w-full md:w-[380px] font-mono text-sm"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-gray-500 ml-2 text-xs">github-data.json</span>
              </div>
              <pre className="text-purple-300/80 overflow-x-auto">
                {`{
  "repos": 42,
  "topLangs": ["TypeScript",
    "Python", "Go"],
  "stars": 128,
  "contributions": 1247,
  "projects": [
    "AI-Resume-Builder",
    "Cloud-Deploy-CLI",
    "React-Dashboard"
  ]
}`}
              </pre>
            </motion.div>

            {/* Arrow */}
            <motion.div
              style={{ scale: arrowScale }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center glow">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <span className="text-xs text-gray-500">AI Processing</span>
            </motion.div>

            {/* Resume side */}
            <motion.div
              style={{ x: resumeX }}
              className="glass-card p-6 w-full md:w-[380px] text-sm"
            >
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-4 h-4 text-purple-400" />
                <span className="text-gray-400 text-xs">resume-output.md</span>
                <span className="ml-auto text-xs text-green-400 font-medium">ATS: 92/100</span>
              </div>
              <div className="space-y-3 text-gray-300">
                <p className="font-semibold text-white">John Doe — Software Engineer</p>
                <p className="text-xs text-gray-400">
                  Full-stack developer with 42 open-source projects and 1,247+ contributions...
                </p>
                <div className="border-t border-white/10 pt-2">
                  <p className="text-xs text-purple-300 font-medium mb-1">Skills</p>
                  <div className="flex flex-wrap gap-1">
                    {["TypeScript", "Python", "Go", "React", "Node.js", "AWS"].map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 bg-purple-500/10 border border-purple-500/20 rounded text-xs"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-t border-white/10 pt-2">
                  <p className="text-xs text-purple-300 font-medium mb-1">Projects</p>
                  <p className="text-xs">
                    • Built AI-Resume-Builder — <strong>128 stars</strong>, automated resume generation...
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ──────────── HOW IT WORKS — 3 STEPS ──────────── */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Three Steps. <span className="gradient-text">One Resume.</span>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Github className="w-6 h-6" />,
                step: "01",
                title: "Connect GitHub",
                desc: "Enter your GitHub username. We analyze repos, languages, stars, and contributions.",
              },
              {
                icon: <Brain className="w-6 h-6" />,
                step: "02",
                title: "AI Generation",
                desc: "Our AI transforms your developer footprint into impact-driven bullet points with ATS keywords.",
              },
              {
                icon: <Target className="w-6 h-6" />,
                step: "03",
                title: "Get Your Resume",
                desc: "Receive an ATS score, improvement tips, and a recruiter-ready resume — ready to copy and apply.",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="glass-card p-8 group hover:border-purple-500/30 transition-all duration-500">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center text-purple-400 group-hover:from-purple-500/40 group-hover:to-blue-500/40 transition-all">
                      {item.icon}
                    </div>
                    <span className="text-4xl font-bold text-white/5 group-hover:text-white/10 transition-colors">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── FEATURES GRID ──────────── */}
      <section className="py-32 px-6 bg-grid relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-600/5 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="gradient-text">Stand Out</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Powered by real data from your developer profiles — not generic templates.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: <Github className="w-5 h-5" />,
                title: "GitHub Integration",
                desc: "Analyzes repos, stars, languages, and contributions to build an impact-driven profile.",
              },
              {
                icon: <BarChart3 className="w-5 h-5" />,
                title: "ATS Score",
                desc: "Get a 0–100 score showing how well your resume passes automated screening systems.",
              },
              {
                icon: <Linkedin className="w-5 h-5" />,
                title: "LinkedIn Summary",
                desc: "Generates a polished LinkedIn bio from your data — ready to paste.",
              },
              {
                icon: <Code2 className="w-5 h-5" />,
                title: "Smart Skill Extraction",
                desc: "Detects languages and frameworks from repositories — no manual input needed.",
              },
              {
                icon: <Target className="w-5 h-5" />,
                title: "Role-Optimized",
                desc: "Tailored for your target role with industry-specific keywords and formatting.",
              },
              {
                icon: <Shield className="w-5 h-5" />,
                title: "Privacy First",
                desc: "Uses only public GitHub data. Your information never leaves the generation session.",
              },
            ].map((feature, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="glass-card p-6 flex gap-4 hover:border-purple-500/30 transition-all duration-500 group">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 flex-shrink-0 group-hover:bg-purple-500/20 transition-all">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── SOCIAL PROOF / STATS ──────────── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="glass-card p-10 text-center glow">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { value: "30s", label: "Avg. Generation" },
                  { value: "92+", label: "Avg. ATS Score" },
                  { value: "100%", label: "Free" },
                  { value: "1 Night", label: "Built In" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ──────────── FINAL CTA ──────────── */}
      <section className="py-32 px-6 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
        <FadeIn className="relative z-10">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 max-w-3xl mx-auto leading-tight">
            Ready to Let Your{" "}
            <span className="gradient-text">Code Speak</span> for You?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Stop spending hours on resumes. Start landing interviews.
          </p>
          <Link
            href="/login"
            className="group inline-flex items-center gap-2 px-10 py-4 rounded-2xl font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all duration-300 text-lg glow"
          >
            Generate My Resume
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeIn>
      </section>

      {/* ──────────── FOOTER ──────────── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-semibold gradient-text">DevResume AI</span>
          </div>
          <p className="text-sm text-gray-500">
            Built with ❤️ overnight by{" "}
            <a
              href="https://github.com/lakshay"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              Lakshay
            </a>
          </p>
          <div className="flex items-center gap-4 text-gray-500">
            <a href="#" className="hover:text-white transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
