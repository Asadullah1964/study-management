// app/page.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const features = [
  {
    title: "Smart timetable",
    description:
      "Plan your week by subjects, classes, and exams with a drag-and-drop style timetable.",
    tag: "Schedule",
  },
  {
    title: "Unified study notes",
    description:
      "Keep all your lecture notes, formulas, and important links in one organized space.",
    tag: "Notes",
  },
  {
    title: "AI study assistant",
    description:
      "Ask questions on your syllabus, generate summaries, and get personalized study plans.",
    tag: "AI",
  },
  {
    title: "Progress tracking",
    description:
      "Track completed tasks, upcoming deadlines, and daily study streaks at a glance.",
    tag: "Analytics",
  },
];

export default function LandingPage() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className="bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/80 text-sm font-bold">
              SF
            </div>
            <span className="text-sm font-semibold tracking-tight md:text-base">
              StudyFlow
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-white">
              How it works
            </a>
            <a href="#for-whom" className="hover:text-white">
              For students
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-xs font-medium text-slate-300 hover:text-white md:text-sm"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-blue-500 px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-400 md:px-4 md:py-2 md:text-sm"
            >
              Get started free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-10 md:flex-row md:items-center md:gap-16 md:px-6 md:pb-24 md:pt-16">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1 text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Designed for college & school students
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-50 md:text-5xl">
              All‑in‑one hub for your{" "}
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                study life
              </span>
              .
            </h1>
            <p className="max-w-xl text-sm text-slate-300 md:text-base">
              Create your timetable, manage notes, plan assignments, and get
              help from an AI study assistant — all in a single, distraction‑free
              dashboard.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-full bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-400"
            >
              Start now – it&apos;s free
            </Link>
            <div className="flex items-center gap-2 text-xs text-slate-400 md:text-sm">
              <span className="h-6 w-6 rounded-full bg-emerald-500/20 text-center text-[10px] leading-6 text-emerald-300">
                ✓
              </span>
              No credit card. Just log in and start organizing your semester.
            </div>
          </div>

          <div className="grid max-w-xl grid-cols-2 gap-4 pt-2 text-xs text-slate-300 md:text-sm">
            <div className="space-y-1">
              <p className="font-semibold text-slate-100">
                Replace 5 different apps.
              </p>
              <p>Timetable, to‑dos, notes, reminders, and analytics in one app.</p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-slate-100">
                Built for real courses.
              </p>
              <p>Attach subjects, topics, and exam dates to every task or note.</p>
            </div>
          </div>
        </div>

        {/* Right side: dashboard preview card */}
        <div className="flex-1">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-2xl shadow-blue-500/20 backdrop-blur">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
              <span className="font-medium text-slate-200">
                Preview: Student dashboard
              </span>
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                Live sync
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-2 rounded-xl bg-slate-950/70 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Today&apos;s timetable
                </p>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between rounded-lg bg-slate-900 px-2 py-1.5">
                    <span>DSA Lecture</span>
                    <span className="text-slate-400">09:00 – 10:00</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-900 px-2 py-1.5">
                    <span>Operating Systems Lab</span>
                    <span className="text-slate-400">11:00 – 13:00</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-900 px-2 py-1.5">
                    <span>Maths Revision</span>
                    <span className="text-slate-400">19:00 – 20:00</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-xl bg-slate-950/70 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Focus stats
                  </p>
                  <span className="text-[10px] text-emerald-300">
                    +18% vs last week
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-lg bg-slate-900 p-2">
                    <p className="text-[10px] text-slate-400">Study time</p>
                    <p className="text-sm font-semibold text-slate-50">
                      4h 20m
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-900 p-2">
                    <p className="text-[10px] text-slate-400">Tasks done</p>
                    <p className="text-sm font-semibold text-slate-50">7 / 9</p>
                  </div>
                  <div className="rounded-lg bg-slate-900 p-2">
                    <p className="text-[10px] text-slate-400">Streak</p>
                    <p className="text-sm font-semibold text-slate-50">6 days</p>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">
                  <p className="text-[10px] text-slate-400">AI assistant</p>
                  <p className="mt-1 text-xs text-slate-200">
                    &ldquo;You have Calculus exam in 3 days. Suggesting a 2‑hour
                    revision block today at 8 PM.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-slate-800/60 bg-slate-950/60"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <div className="mb-8 max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Everything you need in one place.
            </h2>
            <p className="text-sm text-slate-300 md:text-base">
              StudyFlow replaces scattered apps with a single workspace designed
              just for students and their timetable, notes, and exams.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-blue-500/70 hover:bg-slate-900/90"
              >
                <div className="mb-3 inline-flex rounded-full bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium tracking-wide text-blue-300 group-hover:bg-blue-500/20">
                  {feature.tag}
                </div>
                <h3 className="mb-1 text-sm font-semibold text-slate-50 md:text-base">
                  {feature.title}
                </h3>
                <p className="text-xs text-slate-300 md:text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-t border-slate-800/60 bg-slate-950"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <div className="mb-8 max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              From chaos to a clear plan in minutes.
            </h2>
            <p className="text-sm text-slate-300 md:text-base">
              Setup is fast. Connect your subjects, add exams, and let the AI
              assistant help you plan what to study and when.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Step 1
              </p>
              <h3 className="mb-1 text-sm font-semibold text-slate-50 md:text-base">
                Add your semester
              </h3>
              <p className="text-xs text-slate-300 md:text-sm">
                Create subjects, add class timings, and enter upcoming exams or
                assignment deadlines.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Step 2
              </p>
              <h3 className="mb-1 text-sm font-semibold text-slate-50 md:text-base">
                Plan your week
              </h3>
              <p className="text-xs text-slate-300 md:text-sm">
                Use the timetable and tasks to spread your workload evenly
                through the week.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Step 3
              </p>
              <h3 className="mb-1 text-sm font-semibold text-slate-50 md:text-base">
                Study with AI support
              </h3>
              <p className="text-xs text-slate-300 md:text-sm">
                Ask the AI assistant doubts, generate summaries, and get daily
                study recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Audience + CTA */}
      <section
        id="for-whom"
        className="border-t border-slate-800/60 bg-slate-950/90"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <div className="grid gap-8 md:grid-cols-[2fr,1.2fr] md:items-center">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Perfect for school, college, and competitive exam prep.
              </h2>
              <ul className="space-y-2 text-sm text-slate-300 md:text-base">
                <li>
                  • Engineering, medical, and degree students managing heavy
                  timetables.
                </li>
                <li>
                  • School students preparing for boards or competitive exams.
                </li>
                <li>
                  • Self‑learners tracking online courses and side projects.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-blue-500/60 bg-gradient-to-br from-blue-600 to-indigo-500 p-5 text-slate-50 shadow-xl shadow-blue-500/40">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-100">
                Ready to start?
              </p>
              <p className="mb-4 text-sm md:text-base">
                Create your free account and get your personalized study
                dashboard in less than 2 minutes.
              </p>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-full bg-slate-950/90 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-900"
              >
                Create my study space
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 md:flex-row md:px-6">
          <p>© {year ?? 2025} StudyFlow. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-slate-300">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-slate-300">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
