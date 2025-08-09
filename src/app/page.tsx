"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Mail, Check, Shield, Zap, Images, Languages, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/**
 * BRUISER – Minimal Landing Page (Next.js + shadcn/ui)
 * - Bilingual (EN/VI)
 * - Dark/Light mode toggle
 * - Waitlist email form (replace FORM_ENDPOINT)
 * - Elegant teal/cyan accent (no purple)
 *
 * Usage: place this as `app/page.tsx` in a Next.js App Router project
 * with Tailwind + shadcn/ui installed. Replace FORM_ENDPOINT below.
 */

const FORM_ENDPOINT = "/api/subscribe"; // TODO: implement an API route or replace with Formspree/Getform URL

export default function Home() {
  const [lang, setLang] = useState<"en" | "vi">("en");
  const t = useMemo(() => tr(lang), [lang]);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState<string>("");
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  // Init + persist theme
  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem("bruiser-theme")) as
      | "light"
      | "dark"
      | null;
    const initial = stored || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    setTheme(initial);
  }, []);
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", theme === "dark");
      localStorage.setItem("bruiser-theme", theme);
    }
  }, [theme]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage(t.invalidEmail);
      return;
    }
    try {
      setStatus("loading");
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "bruiser-landing" })
      });
      if (res.ok) {
        setStatus("ok");
        setMessage(t.thanks);
        setEmail("");
      } else {
        throw new Error(await res.text());
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setMessage(t.errorGeneric);
    }
  }

  return (
    <main className="min-h-screen bg-white text-zinc-900 antialiased transition-colors duration-200 dark:bg-black dark:text-zinc-100">
      {/* Header */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500" />
          <span className="font-semibold tracking-wide">Bruiser</span>
          <span className="ml-2 rounded-full border border-zinc-300 px-2 py-0.5 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            {t.badgeSoon}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setLang(lang === "en" ? "vi" : "en")}>
            <Languages className="mr-2 h-4 w-4" /> {lang === "en" ? "VI" : "EN"}
          </Button>
          <Button variant="outline" size="icon" aria-label={t.toggleTheme} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-5 pt-10 pb-16 md:pt-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(20,184,166,0.18),_rgba(0,0,0,0))] dark:bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.18),_rgba(0,0,0,0))]" />
        <div className="max-w-3xl">
          <h1 className="text-balance bg-gradient-to-br from-zinc-900 to-zinc-500 bg-clip-text text-4xl font-bold leading-tight text-transparent dark:from-white dark:to-zinc-400 md:text-6xl">
            {t.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-zinc-600 dark:text-zinc-400 md:text-lg">
            {t.subhead}
          </p>
          <ul className="mt-6 grid gap-3 text-sm text-zinc-700 dark:text-zinc-300 md:grid-cols-2">
            <li className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-500"/>{t.points.private}</li>
            <li className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-500"/>{t.points.visual}</li>
            <li className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-500"/>{t.points.agents}</li>
            <li className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-500"/>{t.points.citations}</li>
          </ul>

          {/* Waitlist */}
          <form onSubmit={onSubmit} className="mt-8 flex w-full max-w-xl items-center gap-3">
            <div className="relative flex-1">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.placeholder}
                className="w-full rounded-2xl border-zinc-300 bg-white pl-9 pr-3 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 focus-visible:ring-teal-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                required
              />
            </div>
            <Button type="submit" disabled={status === "loading"} className="rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 px-5 py-6 text-sm font-semibold text-white shadow-lg shadow-teal-900/20 hover:opacity-95 disabled:opacity-60">
              {status === "loading" ? t.btnLoading : t.btnNotify}
            </Button>
          </form>
          {status !== "idle" && (
            <p className={`mt-3 text-sm ${status === "ok" ? "text-emerald-600 dark:text-emerald-400" : status === "error" ? "text-rose-600 dark:text-rose-400" : "text-zinc-600 dark:text-zinc-400"}`}>
              {message}
            </p>
          )}

          <p className="mt-6 text-xs text-zinc-500 dark:text-zinc-500">{t.waitNote}</p>
        </div>

        {/* Feature cards */}
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <Card className="rounded-3xl border-zinc-200 bg-zinc-50/60 dark:border-zinc-900 dark:bg-zinc-950/40">
            <CardHeader className="pb-2">
              <CardTitle className="inline-flex items-center gap-2 text-sm">
                <Shield className="h-5 w-5 text-teal-500"/>
                {t.cards.privacyTitle}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-600 dark:text-zinc-400">{t.cards.privacyDesc}</CardContent>
          </Card>
          <Card className="rounded-3xl border-zinc-200 bg-zinc-50/60 dark:border-zinc-900 dark:bg-zinc-950/40">
            <CardHeader className="pb-2">
              <CardTitle className="inline-flex items-center gap-2 text-sm">
                <Images className="h-5 w-5 text-teal-500"/>
                {t.cards.visualTitle}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-600 dark:text-zinc-400">{t.cards.visualDesc}</CardContent>
          </Card>
          <Card className="rounded-3xl border-zinc-200 bg-zinc-50/60 dark:border-zinc-900 dark:bg-zinc-950/40">
            <CardHeader className="pb-2">
              <CardTitle className="inline-flex items-center gap-2 text-sm">
                <Zap className="h-5 w-5 text-teal-500"/>
                {t.cards.agentsTitle}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-600 dark:text-zinc-400">{t.cards.agentsDesc}</CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-5 py-10 text-sm text-zinc-500">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-900 md:flex-row md:items-center">
          <div className="space-y-1">
            <div className="font-semibold text-zinc-700 dark:text-zinc-300">Bruiser</div>
            <div className="text-xs">{t.slogan}</div>
          </div>
          <div className="text-xs">© {new Date().getFullYear()} Bruiser. {t.rights}</div>
        </div>
      </footer>
    </main>
  );
}

function tr(lang: "en" | "vi") {
  const en = {
    badgeSoon: "Launching soon",
    toggleTheme: "Toggle theme",
    headline: "Your elite agentic AI consultant and task bruiser",
    subhead:
      "Bruiser turns your images and videos into a private, searchable memory on your computer. Ask in English or Vietnamese. Get grounded answers with sources—fast, offline, and privacy-first.",
    points: {
      private: "Local-first • your data never leaves your device",
      visual: "Built for visuals • images & videos understood with AI",
      agents: "Agentic workflows • Curator, Scout, Cleaner, Strategist",
      citations: "Trustworthy • every insight linked to your files",
    },
    placeholder: "Enter your email to join the waitlist",
    btnNotify: "Notify me",
    btnLoading: "Submitting…",
    thanks: "Thanks! You’re on the waitlist — we’ll email you at launch.",
    invalidEmail: "Please enter a valid email address.",
    errorGeneric: "Something went wrong. Please try again in a moment.",
    waitNote: "We’re putting the finishing touches on Bruiser. Join the list and be first to know when we go live.",
    cards: {
      privacyTitle: "Private by design",
      privacyDesc: "On-device indexing and AI. No cloud copies — ideal for teams that care about privacy.",
      visualTitle: "Visual-first",
      visualDesc: "Semantic search for images and video. Auto tags, look‑alikes, transcripts, and smart grouping.",
      agentsTitle: "Elite agents",
      agentsDesc: "Specialized agents plan and execute tasks—organize vaults, surface best assets, and compile briefs.",
    },
    slogan: "Your elite agentic AI consultant and task bruiser.",
    rights: "All rights reserved.",
  } as const;

  const vi = {
    badgeSoon: "Sắp ra mắt",
    toggleTheme: "Đổi giao diện sáng/tối",
    headline: "Cố vấn AI tác vụ đẳng cấp – mạnh mẽ như Bruiser",
    subhead:
      "Bruiser biến ảnh và video của bạn thành bộ nhớ riêng tư có thể tìm kiếm ngay trên máy. Hỏi bằng tiếng Việt hoặc tiếng Anh. Trả lời kèm nguồn — nhanh, ngoại tuyến và tôn trọng quyền riêng tư.",
    points: {
      private: "Ưu tiên nội bộ • dữ liệu không rời khỏi thiết bị",
      visual: "Tập trung hình ảnh • hiểu ảnh & video bằng AI",
      agents: "Quy trình agentic • Curator, Scout, Cleaner, Strategist",
      citations: "Đáng tin cậy • mọi thông tin đều có trích dẫn",
    },
    placeholder: "Nhập email để vào danh sách chờ",
    btnNotify: "Báo tôi khi ra mắt",
    btnLoading: "Đang gửi…",
    thanks: "Cảm ơn! Bạn đã vào danh sách chờ — chúng tôi sẽ email khi ra mắt.",
    invalidEmail: "Vui lòng nhập email hợp lệ.",
    errorGeneric: "Có lỗi xảy ra. Hãy thử lại sau.",
    waitNote: "Chúng tôi đang hoàn thiện Bruiser. Hãy đăng ký để nhận thông báo sớm nhất.",
    cards: {
      privacyTitle: "Riêng tư ngay từ thiết kế",
      privacyDesc: "Lập chỉ mục và AI trên thiết bị. Không sao lưu đám mây — phù hợp đội nhóm coi trọng bảo mật.",
      visualTitle: "Ưu tiên hình ảnh",
      visualDesc: "Tìm kiếm ngữ nghĩa cho ảnh & video. Gợi ý thẻ, nội dung tương tự, transcript và nhóm thông minh.",
      agentsTitle: "Đội ngũ agent tinh nhuệ",
      agentsDesc: "Agent chuyên trách lập kế hoạch và thực thi — sắp xếp kho, chọn nội dung nổi bật, tổng hợp bản tóm lược.",
    },
    slogan: "Cố vấn AI tác vụ đẳng cấp – mạnh mẽ như Bruiser.",
    rights: "Bảo lưu mọi quyền.",
  } as const;

  return lang === "en" ? en : vi;
}
