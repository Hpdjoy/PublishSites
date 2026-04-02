"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import "../../dashboard/dashboard.css";

/* ─── Helper: shorthand for block creation ─── */
const b = (
  id: string, type: string, data: Record<string, any>,
  x: number, y: number, w: string | number, h: string | number, z: number,
  style: Record<string, any> = {}
) => ({ id, type, data, settings: { x, y, width: w, height: h, zIndex: z }, style });

/* ═══════════════════════════════════════════
   TEMPLATE DEFINITIONS — Production-Ready
   ═══════════════════════════════════════════ */

const TEMPLATES = [
  /* ─── BLANK ─── */
  {
    id: "tpl-blank",
    title: "Blank Canvas",
    category: "Basic",
    description: "Start from scratch — a clean white canvas ready for your creativity.",
    color: "#f1f5f9", iconBg: "rgba(99,102,241,0.08)", icon: "📄",
    blocks: "[]",
    pageSettings: {},
  },

  /* ═══════════════════════════════════════════
     BUSINESS / AGENCY LANDING (White, Blue accent)
     ═══════════════════════════════════════════ */
  {
    id: "tpl-agency",
    title: "Business / Agency",
    category: "Business",
    description: "Professional agency page — hero, service cards, stats, testimonial, and contact CTA. Clean white with blue accent.",
    color: "#ffffff", iconBg: "rgba(37,99,235,0.08)", icon: "🏢",
    pageSettings: { backgroundColor: "#ffffff", fontFamily: "Inter, sans-serif" },
    blocks: JSON.stringify([
      // ── NAVIGATION
      b("a1", "text", { text: "Acme Agency" }, 80, 35, "200px", "36px", 1,
        { color: "#0f172a", fontSize: "22px", fontWeight: "800", letterSpacing: "-0.02em" }),
      b("a2", "text", { text: "Services       Work       About" }, 620, 40, "300px", "26px", 1,
        { color: "#64748b", fontSize: "14px", fontWeight: "500" }),
      b("a3", "button", { text: "Book a Call →", href: "#contact" }, 1020, 30, "140px", "42px", 1,
        { backgroundColor: "#2563eb", color: "#fff", fontSize: "14px", fontWeight: "600", borderRadius: "8px" }),

      // ── HERO (y: 120–530)
      b("a4", "text", { text: "DIGITAL TRANSFORMATION AGENCY" }, 80, 130, "400px", "24px", 2,
        { color: "#2563eb", fontSize: "12px", fontWeight: "700", letterSpacing: "0.16em", textTransform: "uppercase" }),
      b("a5", "heading", { text: "We build digital products that drive real business growth.", level: "h1" }, 80, 170, "640px", "180px", 3,
        { color: "#0f172a", fontSize: "52px", fontWeight: "800", lineHeight: "1.15", letterSpacing: "-0.02em" }),
      b("a6", "text", { text: "From strategy to execution — we help startups and enterprises design, build, and scale products that users love and investors fund." }, 80, 370, "540px", "80px", 4,
        { color: "#64748b", fontSize: "18px", lineHeight: "1.7" }),
      b("a7", "button", { text: "Start Your Project", href: "#contact" }, 80, 470, "200px", "52px", 5,
        { backgroundColor: "#2563eb", color: "#fff", fontSize: "16px", fontWeight: "600", borderRadius: "10px" }),
      b("a8", "button", { text: "View Case Studies", href: "#work" }, 300, 470, "190px", "52px", 5,
        { backgroundColor: "transparent", color: "#2563eb", fontSize: "16px", fontWeight: "600", borderRadius: "10px", borderWidth: "2px", borderColor: "#2563eb" }),

      // ── STATS BAR (y: 570–650)
      b("a9", "divider", { thickness: "1px", style: "solid" }, 80, 570, "1040px", "2px", 6,
        { color: "#e2e8f0" }),
      b("a10", "text", { text: "150+\nProjects Delivered" }, 80, 600, "240px", "60px", 7,
        { color: "#0f172a", fontSize: "16px", fontWeight: "700", lineHeight: "1.6" }),
      b("a11", "text", { text: "$42M+\nRevenue Generated" }, 340, 600, "240px", "60px", 7,
        { color: "#0f172a", fontSize: "16px", fontWeight: "700", lineHeight: "1.6" }),
      b("a12", "text", { text: "98%\nClient Retention" }, 600, 600, "240px", "60px", 7,
        { color: "#0f172a", fontSize: "16px", fontWeight: "700", lineHeight: "1.6" }),
      b("a13", "text", { text: "12+\nYears Experience" }, 860, 600, "240px", "60px", 7,
        { color: "#0f172a", fontSize: "16px", fontWeight: "700", lineHeight: "1.6" }),

      // ── SERVICES (y: 720–980)
      b("a14", "text", { text: "WHAT WE DO" }, 80, 720, "200px", "24px", 8,
        { color: "#2563eb", fontSize: "12px", fontWeight: "700", letterSpacing: "0.16em", textTransform: "uppercase" }),
      b("a15", "heading", { text: "Services built for modern businesses", level: "h2" }, 80, 755, "600px", "50px", 9,
        { color: "#0f172a", fontSize: "34px", fontWeight: "700" }),
      b("a16", "card", { title: "🎨  Brand & Design", description: "Full identity systems, UI/UX design, and creative direction that converts visitors into loyal customers." }, 80, 830, "330px", "160px", 10,
        { backgroundColor: "#f8fafc", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "#e2e8f0", color: "#334155", fontSize: "14px", lineHeight: "1.7" }),
      b("a17", "card", { title: "⚡  Web Development", description: "Fast, SEO-optimized web apps built with React, Next.js, and Node.js. Mobile-first, accessible, and scalable." }, 440, 830, "330px", "160px", 10,
        { backgroundColor: "#f8fafc", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "#e2e8f0", color: "#334155", fontSize: "14px", lineHeight: "1.7" }),
      b("a18", "card", { title: "📈  Growth Marketing", description: "SEO, paid ads, and conversion optimization. We drive qualified traffic and turn it into predictable revenue." }, 800, 830, "330px", "160px", 10,
        { backgroundColor: "#f8fafc", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "#e2e8f0", color: "#334155", fontSize: "14px", lineHeight: "1.7" }),

      // ── TESTIMONIAL (y: 1050–1200)
      b("a19", "text", { text: "WHAT CLIENTS SAY" }, 80, 1060, "220px", "24px", 11,
        { color: "#2563eb", fontSize: "12px", fontWeight: "700", letterSpacing: "0.16em", textTransform: "uppercase" }),
      b("a20", "text", { text: "\"Acme Agency transformed our digital presence completely. Our conversion rate increased by 340% within the first quarter. Best agency we've ever worked with.\"" }, 80, 1100, "700px", "100px", 12,
        { color: "#0f172a", fontSize: "22px", fontWeight: "500", lineHeight: "1.6", fontStyle: "italic" }),
      b("a21", "text", { text: "— Sarah Chen, CEO at DataFlow Inc." }, 80, 1215, "350px", "28px", 13,
        { color: "#94a3b8", fontSize: "15px", fontWeight: "500" }),

      // ── BOTTOM CTA (y: 1300–1420)
      b("a22", "heading", { text: "Ready to grow?", level: "h2" }, 300, 1310, "600px", "52px", 14,
        { color: "#0f172a", fontSize: "38px", fontWeight: "700", textAlign: "center" }),
      b("a23", "text", { text: "Let's discuss your project. Free 30-minute strategy call — no commitments." }, 300, 1370, "600px", "40px", 15,
        { color: "#64748b", fontSize: "16px", textAlign: "center", lineHeight: "1.6" }),
      b("a24", "button", { text: "Schedule a Free Strategy Call →", href: "#contact" }, 375, 1430, "450px", "56px", 16,
        { backgroundColor: "#2563eb", color: "#fff", fontSize: "17px", fontWeight: "700", borderRadius: "10px" }),
    ]),
  },

  /* ═══════════════════════════════════════════
     WORKSHOP / WEBINAR (Dark, Orange CTA, be10x-style)
     ═══════════════════════════════════════════ */
  {
    id: "tpl-workshop",
    title: "Workshop / Webinar",
    category: "Marketing",
    description: "High-converting dark registration page — urgency bar, benefits, social proof, and multiple CTAs for workshops and live events.",
    color: "#0c0c1d", iconBg: "rgba(251,146,60,0.15)", icon: "🎓",
    pageSettings: { backgroundColor: "#0c0c1d", fontFamily: "Poppins, sans-serif" },
    blocks: JSON.stringify([
      // ── URGENCY BAR
      b("w1", "text", { text: "🔥 LIMITED SEATS — Register Before Midnight to Get FREE Access + Bonus Toolkit Worth ₹5,000" }, 0, 0, "1200px", "48px", 1,
        { backgroundColor: "#f97316", color: "#ffffff", fontSize: "14px", fontWeight: "700", textAlign: "center", padding: "14px 20px", letterSpacing: "0.02em" }),

      // ── HERO (y: 80–430)
      b("w2", "text", { text: "FREE LIVE WORKSHOP" }, 350, 90, "500px", "24px", 2,
        { color: "#f97316", fontSize: "13px", fontWeight: "700", textAlign: "center", letterSpacing: "0.2em", textTransform: "uppercase" }),
      b("w3", "heading", { text: "Master AI Tools in Just 3 Hours", level: "h1" }, 100, 130, "1000px", "140px", 3,
        { color: "#ffffff", fontSize: "58px", fontWeight: "800", textAlign: "center", lineHeight: "1.12", fontFamily: "Poppins, sans-serif" }),
      b("w4", "text", { text: "Join 50,000+ professionals who used AI to save 4+ hours every day.\nBeginner-friendly. Hands-on. 100% practical." }, 200, 290, "800px", "70px", 4,
        { color: "#94a3b8", fontSize: "19px", textAlign: "center", lineHeight: "1.7" }),
      b("w5", "button", { text: "Register Now — It's FREE →", href: "#register" }, 350, 385, "500px", "66px", 5,
        { backgroundColor: "#f97316", color: "#ffffff", fontSize: "21px", fontWeight: "700", textAlign: "center", borderRadius: "12px" }),
      b("w6", "text", { text: "📅  Saturday, April 5   |   ⏰  7 PM – 10 PM IST   |   📍  Live on Zoom" }, 300, 470, "600px", "34px", 6,
        { color: "#475569", fontSize: "14px", textAlign: "center" }),

      // ── STATS BAR (y: 540–610)
      b("w7", "text",  { text: "50,000+\nStudents Trained" }, 60, 545, "260px", "65px", 7,
        { color: "#ffffff", fontSize: "17px", fontWeight: "700", textAlign: "center", lineHeight: "1.7" }),
      b("w8", "text",  { text: "4.9 ⭐\nAverage Rating" }, 340, 545, "260px", "65px", 7,
        { color: "#ffffff", fontSize: "17px", fontWeight: "700", textAlign: "center", lineHeight: "1.7" }),
      b("w9", "text",  { text: "120+\nCompanies Trust Us" }, 620, 545, "260px", "65px", 7,
        { color: "#ffffff", fontSize: "17px", fontWeight: "700", textAlign: "center", lineHeight: "1.7" }),
      b("w10", "text", { text: "FREE\nToolkit + Certificate" }, 900, 545, "260px", "65px", 7,
        { color: "#ffffff", fontSize: "17px", fontWeight: "700", textAlign: "center", lineHeight: "1.7" }),

      // ── WHAT YOU'LL LEARN (y: 660–910)
      b("w11", "heading", { text: "What You Will Learn", level: "h2" }, 350, 670, "500px", "50px", 8,
        { color: "#ffffff", fontSize: "36px", fontWeight: "700", textAlign: "center" }),
      b("w12", "text", { text: "✅  ChatGPT prompts that save 4 hours every day\n✅  AI tools for presentations, reports & emails\n✅  Automate repetitive workflows with no-code\n✅  Create high-quality content 10x faster" }, 80, 750, "500px", "180px", 9,
        { color: "#e2e8f0", fontSize: "17px", lineHeight: "2.1", backgroundColor: "rgba(255,255,255,0.03)", borderRadius: "16px", padding: "28px 32px", borderWidth: "1px", borderColor: "rgba(255,255,255,0.07)" }),
      b("w13", "text", { text: "✅  Build AI agents without writing code\n✅  Use AI for video editing & graphic design\n✅  Exclusive toolkit worth ₹5,000 — FREE\n✅  Certificate of completion + 7-day replay" }, 620, 750, "500px", "180px", 9,
        { color: "#e2e8f0", fontSize: "17px", lineHeight: "2.1", backgroundColor: "rgba(255,255,255,0.03)", borderRadius: "16px", padding: "28px 32px", borderWidth: "1px", borderColor: "rgba(255,255,255,0.07)" }),

      // ── WHO IS THIS FOR (y: 980–1180)
      b("w14", "heading", { text: "Who Is This Workshop For?", level: "h2" }, 300, 990, "600px", "50px", 10,
        { color: "#ffffff", fontSize: "34px", fontWeight: "700", textAlign: "center" }),
      b("w15", "text", { text: "👨‍💼  Working Professionals looking to boost productivity\n👩‍💻  Freelancers & Entrepreneurs who want an unfair advantage\n🎓  Students & Job Seekers preparing for AI-first careers\n📊  Business Owners who want to reduce operational costs" }, 200, 1060, "800px", "170px", 11,
        { color: "#94a3b8", fontSize: "17px", lineHeight: "2.2", textAlign: "center" }),

      // ── FINAL CTA (y: 1280–1400)
      b("w16", "text", { text: "Don't Miss This — Seats Are Filling Fast" }, 300, 1300, "600px", "46px", 12,
        { color: "#ffffff", fontSize: "30px", fontWeight: "700", textAlign: "center" }),
      b("w17", "button", { text: "👉  Claim Your FREE Seat Now", href: "#register" }, 300, 1365, "600px", "66px", 13,
        { backgroundColor: "#f97316", color: "#ffffff", fontSize: "21px", fontWeight: "700", textAlign: "center", borderRadius: "12px" }),
      b("w18", "text", { text: "100% Free · No Credit Card · Live + Interactive · Join 50,000+ Alumni" }, 300, 1450, "600px", "30px", 14,
        { color: "#475569", fontSize: "13px", textAlign: "center" }),
    ]),
  },

  /* ═══════════════════════════════════════════
     SAAS PRODUCT LANDING (Dark, Indigo)
     ═══════════════════════════════════════════ */
  {
    id: "tpl-saas",
    title: "SaaS Product Landing",
    category: "Business",
    description: "Premium dark SaaS page with feature grid, testimonial, and sign-up CTA — optimized for developer tools and B2B products.",
    color: "#050816", iconBg: "rgba(99,102,241,0.12)", icon: "🚀",
    pageSettings: { backgroundColor: "#050816", fontFamily: "Inter, sans-serif" },
    blocks: JSON.stringify([
      // ── NAV
      b("s1", "text", { text: "⚡ FlowStack" }, 80, 30, "180px", "36px", 1,
        { color: "#ffffff", fontSize: "20px", fontWeight: "800" }),
      b("s2", "text", { text: "Features       Pricing       Docs" }, 500, 36, "300px", "24px", 1,
        { color: "#64748b", fontSize: "14px", fontWeight: "500" }),
      b("s3", "button", { text: "Get Started Free", href: "#" }, 1020, 26, "140px", "42px", 1,
        { backgroundColor: "#6366f1", color: "#fff", fontSize: "13px", fontWeight: "600", borderRadius: "8px" }),

      // ── HERO (y: 100–460)
      b("s4", "text", { text: "TRUSTED BY 2,000+ COMPANIES" }, 350, 110, "500px", "24px", 2,
        { color: "#6366f1", fontSize: "12px", fontWeight: "700", textAlign: "center", letterSpacing: "0.16em", textTransform: "uppercase" }),
      b("s5", "heading", { text: "Ship faster with the\nall-in-one developer platform", level: "h1" }, 100, 150, "1000px", "160px", 3,
        { color: "#ffffff", fontSize: "56px", fontWeight: "800", textAlign: "center", lineHeight: "1.15", letterSpacing: "-0.02em" }),
      b("s6", "text", { text: "Deploy, monitor, and scale your applications with zero config.\nTrusted by teams at Stripe, Vercel, and Linear." }, 250, 330, "700px", "70px", 4,
        { color: "#94a3b8", fontSize: "19px", textAlign: "center", lineHeight: "1.7" }),
      b("s7", "button", { text: "Start Free Trial →", href: "#" }, 380, 420, "210px", "54px", 5,
        { backgroundColor: "#6366f1", color: "#fff", fontSize: "17px", fontWeight: "700", borderRadius: "10px" }),
      b("s8", "button", { text: "View Demo", href: "#" }, 610, 420, "180px", "54px", 5,
        { backgroundColor: "rgba(255,255,255,0.05)", color: "#e2e8f0", fontSize: "17px", fontWeight: "600", borderRadius: "10px", borderWidth: "1px", borderColor: "rgba(255,255,255,0.12)" }),
      b("s9", "text", { text: "No credit card · 14-day trial · Cancel anytime" }, 380, 490, "440px", "28px", 6,
        { color: "#475569", fontSize: "13px", textAlign: "center" }),

      // ── FEATURES (y: 560–860)
      b("s10", "heading", { text: "Everything you need to ship", level: "h2" }, 300, 570, "600px", "50px", 7,
        { color: "#ffffff", fontSize: "38px", fontWeight: "700", textAlign: "center" }),
      b("s11", "text", { text: "One platform. Zero config. Infinite scale." }, 380, 625, "440px", "30px", 8,
        { color: "#64748b", fontSize: "16px", textAlign: "center" }),
      b("s12", "card", { title: "⚡  Instant Deploys", description: "Push code, get a live URL in seconds. Git-connected with automatic rollbacks and preview deployments." }, 80, 690, "340px", "170px", 9,
        { color: "#e2e8f0", fontSize: "14px", lineHeight: "1.7", backgroundColor: "rgba(99,102,241,0.05)", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "rgba(99,102,241,0.14)" }),
      b("s13", "card", { title: "📊  Real-Time Analytics", description: "Track performance, errors, and user behavior in one dashboard. Set alerts before users notice issues." }, 440, 690, "340px", "170px", 9,
        { color: "#e2e8f0", fontSize: "14px", lineHeight: "1.7", backgroundColor: "rgba(99,102,241,0.05)", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "rgba(99,102,241,0.14)" }),
      b("s14", "card", { title: "🔒  Enterprise Security", description: "SOC 2 Type II, GDPR compliant, SSO, role-based access. Your data is encrypted at rest and in transit." }, 800, 690, "340px", "170px", 9,
        { color: "#e2e8f0", fontSize: "14px", lineHeight: "1.7", backgroundColor: "rgba(99,102,241,0.05)", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "rgba(99,102,241,0.14)" }),

      // ── TESTIMONIAL (y: 920–1020)
      b("s15", "text", { text: "\"FlowStack cut our deploy time from 45 minutes to 12 seconds. It's a different reality.\"" }, 200, 930, "800px", "60px", 10,
        { color: "#ffffff", fontSize: "21px", textAlign: "center", lineHeight: "1.6", fontStyle: "italic" }),
      b("s16", "text", { text: "— Alex Rivera, CTO at NexaLabs (Series B, $28M raised)" }, 350, 1000, "500px", "28px", 11,
        { color: "#64748b", fontSize: "14px", textAlign: "center" }),

      // ── CTA (y: 1080–1200)
      b("s17", "heading", { text: "Start building today", level: "h2" }, 350, 1100, "500px", "48px", 12,
        { color: "#ffffff", fontSize: "36px", fontWeight: "700", textAlign: "center" }),
      b("s18", "text", { text: "Join 2,000+ teams already shipping faster." }, 370, 1155, "460px", "30px", 13,
        { color: "#64748b", fontSize: "16px", textAlign: "center" }),
      b("s19", "button", { text: "Get Started Free — No Credit Card", href: "#" }, 325, 1205, "550px", "58px", 14,
        { backgroundColor: "#6366f1", color: "#fff", fontSize: "18px", fontWeight: "700", borderRadius: "10px" }),
    ]),
  },

  /* ═══════════════════════════════════════════
     LINK IN BIO (Dark, Multi-color)
     ═══════════════════════════════════════════ */
  {
    id: "tpl-linkinbio",
    title: "Link in Bio",
    category: "Social",
    description: "Minimal mobile-first profile page with social links — ideal for Instagram, YouTube, TikTok, and creator bios.",
    color: "#0f172a", iconBg: "rgba(244,63,94,0.1)", icon: "🔗",
    pageSettings: { backgroundColor: "#0f172a", fontFamily: "Poppins, sans-serif" },
    blocks: JSON.stringify([
      b("l1", "heading", { text: "@yourbrandname", level: "h2" }, 350, 80, "500px", "50px", 1,
        { color: "#ffffff", fontSize: "30px", fontWeight: "700", textAlign: "center" }),
      b("l2", "text", { text: "Content Creator · Coach · Speaker 🎤\nHelping 100K+ people build their personal brand" }, 300, 145, "600px", "60px", 2,
        { color: "#94a3b8", fontSize: "15px", textAlign: "center", lineHeight: "1.7" }),

      b("l3", "button", { text: "🎥  Watch My Latest Video", href: "#" }, 350, 240, "500px", "60px", 3,
        { backgroundColor: "#ef4444", color: "#fff", fontSize: "16px", fontWeight: "600", borderRadius: "14px", textAlign: "center" }),
      b("l4", "button", { text: "🎓  Free Course — AI for Beginners", href: "#" }, 350, 316, "500px", "60px", 4,
        { backgroundColor: "rgba(255,255,255,0.05)", color: "#e2e8f0", fontSize: "16px", fontWeight: "600", borderRadius: "14px", textAlign: "center", borderWidth: "1px", borderColor: "rgba(255,255,255,0.1)" }),
      b("l5", "button", { text: "📸  Follow on Instagram", href: "#" }, 350, 392, "500px", "60px", 5,
        { backgroundColor: "rgba(255,255,255,0.05)", color: "#e2e8f0", fontSize: "16px", fontWeight: "600", borderRadius: "14px", textAlign: "center", borderWidth: "1px", borderColor: "rgba(255,255,255,0.1)" }),
      b("l6", "button", { text: "📩  Join 12K+ on My Newsletter", href: "#" }, 350, 468, "500px", "60px", 6,
        { backgroundColor: "#6366f1", color: "#fff", fontSize: "16px", fontWeight: "600", borderRadius: "14px", textAlign: "center" }),
      b("l7", "button", { text: "💼  Book a 1:1 Coaching Call ($99)", href: "#" }, 350, 544, "500px", "60px", 7,
        { backgroundColor: "rgba(255,255,255,0.05)", color: "#e2e8f0", fontSize: "16px", fontWeight: "600", borderRadius: "14px", textAlign: "center", borderWidth: "1px", borderColor: "rgba(255,255,255,0.1)" }),
      b("l8", "button", { text: "🛒  Shop My Merch", href: "#" }, 350, 620, "500px", "60px", 8,
        { backgroundColor: "rgba(255,255,255,0.05)", color: "#e2e8f0", fontSize: "16px", fontWeight: "600", borderRadius: "14px", textAlign: "center", borderWidth: "1px", borderColor: "rgba(255,255,255,0.1)" }),

      b("l9", "text", { text: "Made with ❤️ using PublishSites" }, 425, 720, "350px", "28px", 9,
        { color: "#475569", fontSize: "12px", textAlign: "center" }),
    ]),
  },

  /* ═══════════════════════════════════════════
     ONLINE COURSE SALES PAGE (Dark, Green)
     ═══════════════════════════════════════════ */
  {
    id: "tpl-course",
    title: "Online Course Sales",
    category: "Education",
    description: "Full course sales funnel — curriculum modules, instructor bio, pricing with discount, and strong final CTA.",
    color: "#111827", iconBg: "rgba(16,185,129,0.1)", icon: "📚",
    pageSettings: { backgroundColor: "#111827", fontFamily: "Inter, sans-serif" },
    blocks: JSON.stringify([
      // ── HERO (y: 60–380)
      b("c1", "text", { text: "ONLINE COURSE" }, 400, 65, "400px", "24px", 1,
        { color: "#10b981", fontSize: "12px", fontWeight: "700", textAlign: "center", letterSpacing: "0.2em", textTransform: "uppercase" }),
      b("c2", "heading", { text: "The Complete AI Mastery Course", level: "h1" }, 100, 100, "1000px", "120px", 2,
        { color: "#ffffff", fontSize: "52px", fontWeight: "800", textAlign: "center", lineHeight: "1.2" }),
      b("c3", "text", { text: "Go from complete beginner to AI power-user in 30 days.\n50+ hands-on projects. Lifetime access. Industry certificate." }, 200, 240, "800px", "70px", 3,
        { color: "#9ca3af", fontSize: "18px", textAlign: "center", lineHeight: "1.7" }),
      b("c4", "button", { text: "Enroll Now — ₹999 (90% OFF)", href: "#" }, 375, 330, "450px", "62px", 4,
        { backgroundColor: "#10b981", color: "#fff", fontSize: "19px", fontWeight: "700", borderRadius: "10px" }),
      b("c5", "text", { text: "⭐⭐⭐⭐⭐  4.9/5  ·  12,400+ students  ·  Updated April 2025" }, 325, 408, "550px", "28px", 5,
        { color: "#6b7280", fontSize: "13px", textAlign: "center" }),

      // ── CURRICULUM (y: 480–850)
      b("c6", "heading", { text: "What You'll Learn", level: "h2" }, 350, 490, "500px", "48px", 6,
        { color: "#ffffff", fontSize: "32px", fontWeight: "700", textAlign: "center" }),
      b("c7", "text", { text: "Module 1: Foundations of AI\n• What is AI, ML, and Deep Learning?\n• Understanding prompts and tokens\n• Setting up your AI workspace" }, 80, 565, "510px", "160px", 7,
        { color: "#d1d5db", fontSize: "15px", lineHeight: "1.9", backgroundColor: "rgba(255,255,255,0.025)", borderRadius: "14px", padding: "24px 28px", borderWidth: "1px", borderColor: "rgba(255,255,255,0.06)" }),
      b("c8", "text", { text: "Module 2: Hands-On Projects\n• Build an AI-powered chatbot\n• Automate email workflows\n• Create marketing copy at scale" }, 620, 565, "510px", "160px", 7,
        { color: "#d1d5db", fontSize: "15px", lineHeight: "1.9", backgroundColor: "rgba(255,255,255,0.025)", borderRadius: "14px", padding: "24px 28px", borderWidth: "1px", borderColor: "rgba(255,255,255,0.06)" }),
      b("c9", "text", { text: "Module 3: Advanced AI Skills\n• Fine-tuning AI models\n• Building AI agents (no-code)\n• Monetizing your AI skills" }, 80, 745, "510px", "160px", 7,
        { color: "#d1d5db", fontSize: "15px", lineHeight: "1.9", backgroundColor: "rgba(255,255,255,0.025)", borderRadius: "14px", padding: "24px 28px", borderWidth: "1px", borderColor: "rgba(255,255,255,0.06)" }),
      b("c10", "text", { text: "Module 4: Career & Freelancing\n• Building your AI portfolio\n• Finding high-paying AI gigs\n• Interview prep with AI assistance" }, 620, 745, "510px", "160px", 7,
        { color: "#d1d5db", fontSize: "15px", lineHeight: "1.9", backgroundColor: "rgba(255,255,255,0.025)", borderRadius: "14px", padding: "24px 28px", borderWidth: "1px", borderColor: "rgba(255,255,255,0.06)" }),

      // ── INSTRUCTOR (y: 960–1130)
      b("c11", "heading", { text: "Your Instructor", level: "h2" }, 350, 975, "500px", "48px", 8,
        { color: "#ffffff", fontSize: "32px", fontWeight: "700", textAlign: "center" }),
      b("c12", "text", { text: "Rahul Sharma  ·  Ex-Google AI Engineer\n\n8 years building AI systems at scale. Trained 50,000+ across 40 countries.\nFeatured in TechCrunch, YourStory, and The Economic Times.\n\n\"This course is everything I wish I had when starting out.\"" }, 200, 1040, "800px", "180px", 9,
        { color: "#9ca3af", fontSize: "16px", textAlign: "center", lineHeight: "1.8" }),

      // ── PRICING CTA (y: 1270–1420)
      b("c13", "text", { text: "Regular Price: ₹9,999" }, 425, 1290, "350px", "30px", 10,
        { color: "#6b7280", fontSize: "16px", textAlign: "center", textDecoration: "line-through" }),
      b("c14", "text", { text: "Today Only: ₹999 — Save 90%" }, 350, 1330, "500px", "44px", 11,
        { color: "#10b981", fontSize: "28px", fontWeight: "700", textAlign: "center" }),
      b("c15", "button", { text: "Enroll Now & Transform Your Career →", href: "#" }, 275, 1395, "650px", "66px", 12,
        { backgroundColor: "#10b981", color: "#fff", fontSize: "20px", fontWeight: "700", borderRadius: "10px" }),
      b("c16", "text", { text: "💰 30-day money-back guarantee  ·  🎓 Certificate  ·  ♾️ Lifetime access" }, 300, 1480, "600px", "28px", 13,
        { color: "#6b7280", fontSize: "13px", textAlign: "center" }),
    ]),
  },

  /* ═══════════════════════════════════════════
     PORTFOLIO (White/Light, Clean)
     ═══════════════════════════════════════════ */
  {
    id: "tpl-portfolio",
    title: "Personal Portfolio",
    category: "Personal",
    description: "Clean, modern portfolio — bio, skills, 4 project cards, and contact CTA. Light mode with indigo accents.",
    color: "#f8fafc", iconBg: "rgba(99,102,241,0.08)", icon: "🎨",
    pageSettings: { backgroundColor: "#f8fafc", fontFamily: "Inter, sans-serif" },
    blocks: JSON.stringify([
      // ── NAV
      b("p1", "text", { text: "John Doe" }, 80, 32, "160px", "36px", 1,
        { color: "#0f172a", fontSize: "20px", fontWeight: "800" }),
      b("p2", "text", { text: "Work       About       Contact" }, 780, 38, "280px", "24px", 1,
        { color: "#64748b", fontSize: "14px", fontWeight: "500" }),
      b("p3", "button", { text: "Hire Me", href: "#contact" }, 1060, 30, "100px", "40px", 1,
        { backgroundColor: "#0f172a", color: "#fff", fontSize: "14px", fontWeight: "600", borderRadius: "8px" }),

      // ── HERO (y: 110–470)
      b("p4", "text", { text: "👋  Hi, I'm John" }, 80, 120, "260px", "30px", 2,
        { color: "#6366f1", fontSize: "16px", fontWeight: "600" }),
      b("p5", "heading", { text: "I design & build digital products that people love.", level: "h1" }, 80, 165, "680px", "180px", 3,
        { color: "#0f172a", fontSize: "50px", fontWeight: "800", lineHeight: "1.2", letterSpacing: "-0.02em" }),
      b("p6", "text", { text: "Full-Stack Developer & UI Designer based in Bangalore.\n6+ years of experience turning complex business problems into elegant, user-centered digital solutions." }, 80, 365, "580px", "90px", 4,
        { color: "#64748b", fontSize: "17px", lineHeight: "1.7" }),
      b("p7", "button", { text: "View My Work ↓", href: "#work" }, 80, 475, "180px", "52px", 5,
        { backgroundColor: "#6366f1", color: "#fff", fontSize: "16px", fontWeight: "600", borderRadius: "10px" }),
      b("p8", "button", { text: "Download Resume", href: "#" }, 280, 475, "190px", "52px", 5,
        { backgroundColor: "transparent", color: "#6366f1", fontSize: "16px", fontWeight: "600", borderRadius: "10px", borderWidth: "2px", borderColor: "#6366f1" }),

      // ── SKILLS (y: 580–640)
      b("p9", "text", { text: "SKILLS & TECHNOLOGIES" }, 80, 590, "300px", "24px", 6,
        { color: "#6366f1", fontSize: "12px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase" }),
      b("p10", "text", { text: "React · Next.js · TypeScript · Node.js · Python · PostgreSQL · Figma · TailwindCSS · AWS · Docker" }, 80, 625, "1040px", "32px", 7,
        { color: "#475569", fontSize: "16px" }),

      // ── PROJECTS (y: 700–1050)
      b("p11", "text", { text: "FEATURED PROJECTS" }, 80, 710, "250px", "24px", 8,
        { color: "#6366f1", fontSize: "12px", fontWeight: "700", letterSpacing: "0.12em", textTransform: "uppercase" }),
      b("p12", "card", { title: "🏆  DataFlow Analytics", description: "Full-stack analytics platform — 12,000+ users. Built with React, Node, PostgreSQL. Raised $2.4M seed round. Reduced reporting time by 85%." }, 80, 755, "520px", "170px", 9,
        { color: "#334155", fontSize: "14px", lineHeight: "1.7", backgroundColor: "#ffffff", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "#e2e8f0" }),
      b("p13", "card", { title: "🎯  ContentForge AI", description: "AI content platform — 4,000+ paying subscribers, $50K ARR. Powers blog posts, social captions, and email campaigns with GPT-4." }, 620, 755, "520px", "170px", 9,
        { color: "#334155", fontSize: "14px", lineHeight: "1.7", backgroundColor: "#ffffff", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "#e2e8f0" }),
      b("p14", "card", { title: "🛒  ShopVerse Mobile", description: "E-commerce app — 25K+ downloads. Full design system, Razorpay + Stripe integration, and real-time inventory management." }, 80, 945, "520px", "170px", 9,
        { color: "#334155", fontSize: "14px", lineHeight: "1.7", backgroundColor: "#ffffff", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "#e2e8f0" }),
      b("p15", "card", { title: "📱  HealthTrack Pro", description: "Health tracking app — 60K MAUs. React Native + Firebase. Product Hunt #3 Product of the Day and HealthTech Summit feature." }, 620, 945, "520px", "170px", 9,
        { color: "#334155", fontSize: "14px", lineHeight: "1.7", backgroundColor: "#ffffff", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "#e2e8f0" }),

      // ── CONTACT CTA (y: 1180–1310)
      b("p16", "heading", { text: "Let's Work Together", level: "h2" }, 350, 1190, "500px", "50px", 10,
        { color: "#0f172a", fontSize: "38px", fontWeight: "700", textAlign: "center" }),
      b("p17", "text", { text: "Available for freelance projects and full-time roles.\nLet's build something amazing." }, 300, 1250, "600px", "56px", 11,
        { color: "#64748b", fontSize: "16px", textAlign: "center", lineHeight: "1.6" }),
      b("p18", "button", { text: "📧  hello@johndoe.com — Send a Message", href: "mailto:hello@johndoe.com" }, 300, 1325, "600px", "56px", 12,
        { backgroundColor: "#0f172a", color: "#fff", fontSize: "17px", fontWeight: "600", borderRadius: "10px" }),
    ]),
  },

  /* ═══════════════════════════════════════════
     PRODUCT LAUNCH (Black, Gold)
     ═══════════════════════════════════════════ */
  {
    id: "tpl-product",
    title: "Product Launch Page",
    category: "E-Commerce",
    description: "Dark product launch page — social proof, feature cards, customer review, scarcity CTA. Gold accent for premium feel.",
    color: "#09090b", iconBg: "rgba(234,179,8,0.1)", icon: "🛍️",
    pageSettings: { backgroundColor: "#09090b", fontFamily: "Inter, sans-serif" },
    blocks: JSON.stringify([
      // ── BADGE + HERO (y: 60–420)
      b("e1", "text", { text: "🚀  NOW SHIPPING WORLDWIDE" }, 375, 65, "450px", "28px", 1,
        { color: "#eab308", fontSize: "13px", fontWeight: "700", textAlign: "center", letterSpacing: "0.12em", textTransform: "uppercase" }),
      b("e2", "heading", { text: "The Smartest Product\nYou'll Own This Year", level: "h1" }, 100, 110, "1000px", "150px", 2,
        { color: "#ffffff", fontSize: "56px", fontWeight: "800", textAlign: "center", lineHeight: "1.15", letterSpacing: "-0.02em" }),
      b("e3", "text", { text: "Engineered for performance. Designed for elegance. Built to last.\nFirst 500 customers get 40% off + free worldwide shipping." }, 200, 280, "800px", "70px", 3,
        { color: "#a1a1aa", fontSize: "19px", textAlign: "center", lineHeight: "1.7" }),
      b("e4", "button", { text: "Order Now — 40% OFF", href: "#order" }, 350, 375, "500px", "62px", 4,
        { backgroundColor: "#eab308", color: "#000000", fontSize: "20px", fontWeight: "800", borderRadius: "10px" }),
      b("e5", "text", { text: "✅ Free Shipping   ·   ✅ 30-Day Returns   ·   ✅ 2-Year Warranty" }, 325, 455, "550px", "28px", 5,
        { color: "#52525b", fontSize: "14px", textAlign: "center" }),

      // ── REVIEW (y: 520–650)
      b("e6", "text", { text: "⭐⭐⭐⭐⭐" }, 450, 530, "300px", "32px", 6,
        { color: "#eab308", fontSize: "24px", textAlign: "center" }),
      b("e7", "text", { text: "\"Game-changing. I've tried everything on the market and nothing comes close. The build quality is exceptional and the performance is truly unreal.\"" }, 200, 575, "800px", "70px", 7,
        { color: "#a1a1aa", fontSize: "17px", textAlign: "center", lineHeight: "1.7", fontStyle: "italic" }),
      b("e8", "text", { text: "— Priya Sharma, Verified Buyer  ·  Featured in TechRadar" }, 350, 660, "500px", "28px", 8,
        { color: "#52525b", fontSize: "13px", textAlign: "center" }),

      // ── FEATURES (y: 730–950)
      b("e9", "heading", { text: "Why Everyone Wants This", level: "h2" }, 350, 740, "500px", "48px", 9,
        { color: "#ffffff", fontSize: "34px", fontWeight: "700", textAlign: "center" }),
      b("e10", "card", { title: "⚡  Ultra-Fast", description: "3x faster than the competition. Next-gen silicon that delivers desktop-class performance in your pocket." }, 80, 820, "340px", "170px", 10,
        { color: "#d4d4d8", fontSize: "14px", lineHeight: "1.7", backgroundColor: "rgba(234,179,8,0.03)", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "rgba(234,179,8,0.1)" }),
      b("e11", "card", { title: "🔋  All-Day Battery", description: "18 hours real-world use. Fast-charge to 50% in 20 minutes with the included USB-C adapter." }, 440, 820, "340px", "170px", 10,
        { color: "#d4d4d8", fontSize: "14px", lineHeight: "1.7", backgroundColor: "rgba(234,179,8,0.03)", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "rgba(234,179,8,0.1)" }),
      b("e12", "card", { title: "🎨  Award-Winning Design", description: "2025 Red Dot Award winner. Aerospace-grade aluminum, premium matte finish, considered beautiful by all." }, 800, 820, "340px", "170px", 10,
        { color: "#d4d4d8", fontSize: "14px", lineHeight: "1.7", backgroundColor: "rgba(234,179,8,0.03)", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "rgba(234,179,8,0.1)" }),

      // ── FINAL CTA (y: 1050–1170)
      b("e13", "text", { text: "⏳  Only 127 Units Left at This Price" }, 350, 1060, "500px", "36px", 11,
        { color: "#eab308", fontSize: "22px", fontWeight: "700", textAlign: "center" }),
      b("e14", "button", { text: "Buy Now — Limited Stock Available", href: "#order" }, 275, 1115, "650px", "66px", 12,
        { backgroundColor: "#eab308", color: "#000", fontSize: "20px", fontWeight: "800", borderRadius: "10px" }),
      b("e15", "text", { text: "📦 Fast Delivery (2-5 Days)   ·   💎 Premium Packaging   ·   🤝 Dedicated Support" }, 300, 1200, "600px", "28px", 13,
        { color: "#52525b", fontSize: "13px", textAlign: "center" }),
    ]),
  },

  /* ═══════════════════════════════════════════
     RESTAURANT / LOCAL BUSINESS (Warm, Cream)
     ═══════════════════════════════════════════ */
  {
    id: "tpl-restaurant",
    title: "Restaurant / Café",
    category: "Business",
    description: "Warm landing page for restaurants, cafés, and local businesses — branding, hours, menu highlights, reviews, and reservation CTA.",
    color: "#fef7ed", iconBg: "rgba(234,88,12,0.08)", icon: "🍽️",
    pageSettings: { backgroundColor: "#fef7ed", fontFamily: "Playfair Display, serif" },
    blocks: JSON.stringify([
      // ── BRANDING (y: 50–210)
      b("r1", "heading", { text: "The Golden Fork", level: "h1" }, 250, 60, "700px", "90px", 1,
        { color: "#78350f", fontSize: "56px", fontWeight: "700", textAlign: "center", fontFamily: "Playfair Display, serif" }),
      b("r2", "text", { text: "EST. 2015  ·  FARM-TO-TABLE DINING" }, 400, 160, "400px", "24px", 2,
        { color: "#92400e", fontSize: "12px", fontWeight: "600", textAlign: "center", letterSpacing: "0.2em" }),
      b("r3", "divider", { thickness: "1px", style: "solid" }, 350, 210, "500px", "2px", 3,
        { color: "#d97706" }),

      // ── TAGLINE (y: 240–350)
      b("r4", "text", { text: "A neighborhood bistro serving seasonal, locally-sourced cuisine\nin a warm and intimate setting. Every dish tells a story." }, 175, 245, "850px", "80px", 4,
        { color: "#78350f", fontSize: "19px", textAlign: "center", lineHeight: "1.7", fontStyle: "italic" }),
      b("r5", "button", { text: "Reserve a Table", href: "#reserve" }, 425, 350, "350px", "56px", 5,
        { backgroundColor: "#d97706", color: "#ffffff", fontSize: "17px", fontWeight: "700", borderRadius: "10px" }),

      // ── HOURS & LOCATION (y: 460–670)
      b("r6", "heading", { text: "Hours & Location", level: "h2" }, 350, 465, "500px", "48px", 6,
        { color: "#78350f", fontSize: "30px", fontWeight: "700", textAlign: "center", fontFamily: "Playfair Display, serif" }),
      b("r7", "text", { text: "🕐  Monday — Friday: 11:00 AM – 10:00 PM\n🕐  Saturday — Sunday: 10:00 AM – 11:00 PM\n\n📍  42 MG Road, Koramangala, Bangalore 560034\n📞  +91 98765 43210" }, 275, 530, "650px", "170px", 7,
        { color: "#92400e", fontSize: "16px", lineHeight: "1.9", textAlign: "center" }),

      // ── MENU HIGHLIGHTS (y: 750–980)
      b("r8", "heading", { text: "Menu Highlights", level: "h2" }, 350, 760, "500px", "48px", 8,
        { color: "#78350f", fontSize: "30px", fontWeight: "700", textAlign: "center", fontFamily: "Playfair Display, serif" }),
      b("r9", "card", { title: "🥩  Herb-Crusted Lamb Rack", description: "Slow-roasted with rosemary and thyme, served with truffle mashed potatoes and seasonal vegetables. ₹1,200" }, 80, 840, "340px", "170px", 9,
        { color: "#78350f", fontSize: "14px", lineHeight: "1.7", backgroundColor: "#ffffff", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "#fed7aa" }),
      b("r10", "card", { title: "🐟  Chilean Sea Bass", description: "Wild-caught, pan-seared, served on saffron risotto with a lemon-butter caper sauce. ₹1,450" }, 440, 840, "340px", "170px", 9,
        { color: "#78350f", fontSize: "14px", lineHeight: "1.7", backgroundColor: "#ffffff", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "#fed7aa" }),
      b("r11", "card", { title: "🍫  Chocolate Lava Fondant", description: "Rich Belgian dark chocolate with a molten center, served with vanilla bean gelato and fresh berries. ₹550" }, 800, 840, "340px", "170px", 9,
        { color: "#78350f", fontSize: "14px", lineHeight: "1.7", backgroundColor: "#ffffff", borderRadius: "16px", padding: "28px", borderWidth: "1px", borderColor: "#fed7aa" }),

      // ── REVIEW + CTA (y: 1070–1200)
      b("r12", "text", { text: "\"The best dining experience in Bangalore. Period.\"\n— Zomato Gold Reviews  (4.8 ⭐)" }, 275, 1080, "650px", "70px", 10,
        { color: "#78350f", fontSize: "19px", textAlign: "center", lineHeight: "1.7", fontStyle: "italic" }),
      b("r13", "button", { text: "📞  Call to Reserve  ·  +91 98765 43210", href: "tel:+919876543210" }, 275, 1180, "650px", "56px", 11,
        { backgroundColor: "#d97706", color: "#ffffff", fontSize: "17px", fontWeight: "700", borderRadius: "10px" }),
    ]),
  },
];

const CATEGORIES = ["All", "Basic", "Business", "Marketing", "Social", "Education", "Personal", "E-Commerce"];

export default function TemplatesPage() {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? TEMPLATES
    : TEMPLATES.filter(t => t.category === activeCategory);

  const useTemplate = async (template: typeof TEMPLATES[0]) => {
    setLoading(template.id);
    const newSlug = `page-${Date.now().toString(36)}`;

    const contentJSON = JSON.stringify({
      blocks: JSON.parse(template.blocks),
      pageSettings: template.pageSettings || {},
    });

    const res = await fetch("/api/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: template.title,
        slug: newSlug,
        contentJSON,
      }),
    });

    if (res.ok) {
      const created = await res.json();
      router.push(`/editor/${created.id}`);
    } else {
      setLoading(null);
      alert("Failed to create page from template.");
    }
  };

  return (
    <div className="dashboard-content">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Templates</h1>
          <p className="dashboard-subtitle">Professional, business-ready templates — pick one and customize</p>
        </div>
      </div>

      <div className="template-filters">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`template-filter-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="templates-grid">
        {filtered.map((tpl) => (
          <div key={tpl.id} className="template-card">
            <div className="template-preview" style={{ background: tpl.color }}>
              <div className="template-preview-icon" style={{ background: tpl.iconBg }}>
                <span style={{ fontSize: "36px" }}>{tpl.icon}</span>
              </div>
              <span className="template-category-badge">{tpl.category}</span>
            </div>
            <div className="template-info">
              <h3 className="template-title">{tpl.title}</h3>
              <p className="template-desc">{tpl.description}</p>
              <button
                onClick={() => useTemplate(tpl)}
                disabled={loading !== null}
                className="btn btn-primary template-btn"
              >
                {loading === tpl.id
                  ? "Creating page..."
                  : <><Plus size={16} /> Use This Template</>}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
