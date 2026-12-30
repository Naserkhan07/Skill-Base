import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";

interface Section {
  id: string;
  title: string;
  badge?: string;
  icon: string;
  content: React.ReactNode;
}

export default function PrivacyPolicyPage() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("overview");
  const [localDataStats, setLocalDataStats] = useState({
    completedCount: 0,
    bookmarkCount: 0,
    quizCount: 0,
    storageKb: "0.0",
  });
  const [exportNotice, setExportNotice] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    calculateLocalStats();
  }, []);

  const calculateLocalStats = () => {
    try {
      const raw = localStorage.getItem("skillbase_learner_profile");
      if (raw) {
        const parsed = JSON.parse(raw);
        const bytes = new Blob([raw]).size;
        setLocalDataStats({
          completedCount: parsed.completedTopics?.length || 0,
          bookmarkCount: parsed.bookmarkedTopics?.length || 0,
          quizCount: Object.keys(parsed.quizScores || {}).length || 0,
          storageKb: (bytes / 1024).toFixed(2),
        });
      }
    } catch {
      // Ignore fallback
    }
  };

  const handleExportData = () => {
    try {
      const raw = localStorage.getItem("skillbase_learner_profile") || "{}";
      const blob = new Blob([raw], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `skillbase-privacy-export-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setExportNotice(true);
      setTimeout(() => setExportNotice(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleResetData = () => {
    if (!resetConfirm) {
      setResetConfirm(true);
      return;
    }
    localStorage.removeItem("skillbase_learner_profile");
    setResetConfirm(false);
    calculateLocalStats();
  };

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const sections: Section[] = [
    {
      id: "overview",
      title: "1. Privacy by Design Commitment",
      badge: "Core",
      icon: "🛡️",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            At <strong className="text-white">SkillBase</strong>, we believe that education should be accessible, empowering, and respectful of personal dignity. We build our platform on the principle of <strong className="text-cyan-400">Privacy by Design</strong>: your code, your experiments, and your study rhythms belong exclusively to you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
              <span className="text-xl block mb-1">🚫</span>
              <strong className="text-white text-xs block">Zero Ad Trackers</strong>
              <span className="text-[11px] text-slate-400">We do not sell data to ad brokers.</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
              <span className="text-xl block mb-1">💻</span>
              <strong className="text-white text-xs block">Client-First Code</strong>
              <span className="text-[11px] text-slate-400">Interactive code runs in your browser.</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
              <span className="text-xl block mb-1">📦</span>
              <strong className="text-white text-xs block">Full Data Portability</strong>
              <span className="text-[11px] text-slate-400">One-click JSON export & deletion.</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "information-collection",
      title: "2. Information We Collect",
      icon: "📊",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            We adhere to strict data minimization practices. We only collect information strictly required to provide authentic, progress-tracked educational experiences:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-2 text-slate-300">
            <li>
              <strong>Anonymous Visitors:</strong> Can freely browse all 59+ courses and 3,480+ atomic topics without creating an account or submitting identifying details.
            </li>
            <li>
              <strong>Registered Learners:</strong> If you choose to create a profile, we store your chosen username, email address, password hash (salted using industry-standard bcrypt/Argon2 algorithms), and avatar identifier.
            </li>
            <li>
              <strong>Learning Metrics:</strong> Topics marked completed, bookmarks, mini-project reflections, and quiz assessment scores.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "code-privacy",
      title: "3. Interactive Code & Sandbox Privacy",
      badge: "High Security",
      icon: "⚡",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            SkillBase features full interactive execution terminals for Python, JavaScript, HTML/CSS, SQL, C++, Go, Rust, and others.
          </p>
          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-200 text-xs leading-relaxed">
            🔒 <strong>Client-Isolated Execution:</strong> All scripts executed in the interactive coding terminal are parsed and run client-side inside a sandboxed Web Worker or isolated iframe memory scope. <strong className="text-white">Your code is NEVER transmitted, logged, or saved to external AI training corpora without your explicit authorization.</strong>
          </div>
        </div>
      ),
    },
    {
      id: "storage-caching",
      title: "4. Browser Storage, Cookies & Caching Policy",
      icon: "🍪",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            SkillBase does not utilize tracking cookies, third-party marketing cookies, or fingerprinting beacons. We utilize native browser storage strictly for functional, high-performance operation:
          </p>
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <strong className="text-white">localStorage (Local State)</strong>: Stores your offline tutorial bookmarks, completed lesson checklist, quiz performance history, and active theme preference.
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <strong className="text-white">Browser Cache & Service Worker Cache</strong>: Stores static assets (CSS styles, web fonts, vector icons) for near-instantaneous offline page loading and minimal bandwidth consumption.
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "cdn-infrastructure",
      title: "5. Content Delivery Networks (CDNs) & Edge Operations",
      icon: "🌐",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            To serve educational content across 190+ countries with sub-100ms response times, SkillBase distributes static resources via high-tier Content Delivery Networks (Cloudflare, Vercel Edge, Fastly).
          </p>
          <p>
            Edge servers receive standard HTTP headers (such as IP address and user-agent) purely for packet routing, DDoS mitigation, and SSL handshake validation. These ephemeral network logs are rotated automatically every 24 hours.
          </p>
        </div>
      ),
    },
    {
      id: "gdpr-ccpa",
      title: "6. GDPR, CCPA/CPRA & International Compliance",
      badge: "Compliance",
      icon: "⚖️",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            Regardless of your geographic location, SkillBase provides all learners with global data privacy rights compliant with the European General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA/CPRA):
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2 text-slate-300">
            <li><strong>Right to Access:</strong> Inspect all telemetry and progress data associated with your profile at any time.</li>
            <li><strong>Right to Portability:</strong> Export your complete learning portfolio in machine-readable JSON format.</li>
            <li><strong>Right to Erasure (Forgotten):</strong> Delete your profile, rankings, and local records with a single click.</li>
            <li><strong>Non-Discrimination:</strong> Equal educational access and features regardless of privacy exercise.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "children-privacy",
      title: "7. Children's Privacy (COPPA)",
      icon: "🌱",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            SkillBase is dedicated to fostering coding literacy for students of all backgrounds. We do not knowingly collect personally identifiable information from children under 13 without verified parental consent. If you believe a child has provided identifying information without guardian approval, contact our privacy officer to have the data expunged immediately.
          </p>
        </div>
      ),
    },
    {
      id: "security-measures",
      title: "8. Enterprise Security Standards",
      icon: "🔒",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            We implement defense-in-depth security architectures:
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2 text-slate-300">
            <li><strong>Transport Security:</strong> Strict TLS 1.3 encryption with HTTP Strict Transport Security (HSTS) preloaded.</li>
            <li><strong>Content Security Policy (CSP):</strong> Restricts unauthorized script injection, cross-site scripting (XSS), and malicious clickjacking.</li>
            <li><strong>Sandboxed Previews:</strong> Iframe previews for HTML/CSS run with <code className="text-cyan-300">sandbox="allow-scripts"</code> without access to parent storage or domain cookies.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "contact-dpo",
      title: "9. Data Protection Officer (DPO) Contact",
      icon: "📬",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            For privacy inquiries, data deletion requests, or compliance audits, contact our designated Data Protection Officer:
          </p>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <p className="text-white font-medium">SkillBase Data Protection Office</p>
            <p className="text-slate-400 text-xs">Email: <span className="text-cyan-400 font-mono">privacy@skillbase.dev</span></p>
            <p className="text-slate-400 text-xs">Response SLA: Under 48 business hours for all statutory inquiries</p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500/30">
      {/* Background Aurora Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[15%] w-[600px] h-[500px] rounded-full bg-emerald-600/10 blur-[130px]" />
        <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-600/10 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[500px] rounded-full bg-indigo-600/10 blur-[140px]" />
      </div>

      {/* Header */}
      <header className="relative z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <BrandLogo theme="dark" size="md" onClick={() => navigate("/")} className="cursor-pointer" />
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 pl-4 border-l border-white/10">
              <button onClick={() => navigate("/")} className="hover:text-white transition-colors">
                Home
              </button>
              <span>/</span>
              <span className="text-slate-200 font-medium">Privacy Policy</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/terms")}
              className="text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 transition-all"
            >
              Terms & Conditions →
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 transition-all shadow-md"
            >
              Start Learning
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative z-10 pt-12 pb-10 px-4 sm:px-6 border-b border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
            <span>🛡️</span> Zero-Tracker Privacy Guarantee
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Privacy Policy & Data Security
          </h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Transparent, developer-first privacy standards. Learn how SkillBase safeguards your personal learning journey and code sandboxes.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6 text-xs text-slate-400 font-mono">
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
              Last Updated: October 2026
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              ● GDPR & CCPA Ready
            </span>
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              ● Client Sandbox Isolated
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Quick Table of Contents Sidebar */}
          <aside className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-24 p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-xl space-y-4">
              <div>
                <h2 className="text-xs uppercase font-mono tracking-wider font-bold text-slate-400">
                  Privacy Clauses
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">Quick jump to policy sections</p>
              </div>

              <nav className="space-y-1 max-h-[50vh] overflow-y-auto pr-1">
                {sections.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollTo(section.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-all ${
                        isActive
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                      }`}
                    >
                      <span className="truncate pr-2">
                        {section.icon} {section.title}
                      </span>
                      {section.badge && (
                        <span className="text-[9px] uppercase px-1.5 py-0.2 rounded bg-white/10 font-mono text-slate-300">
                          {section.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Interactive Local Privacy Management Card */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-emerald-500/20 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span>💾</span> Your Browser Data
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    {localDataStats.storageKb} KB
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 space-y-1 border-t border-white/5 pt-2">
                  <div className="flex justify-between">
                    <span>Completed Lessons:</span>
                    <strong className="text-white font-mono">{localDataStats.completedCount}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Bookmarks:</span>
                    <strong className="text-white font-mono">{localDataStats.bookmarkCount}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Quiz Records:</span>
                    <strong className="text-white font-mono">{localDataStats.quizCount}</strong>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={handleExportData}
                    className="w-full py-1.5 px-2.5 rounded-lg text-xs font-medium text-emerald-300 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/30 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>📥</span> Export My Data (JSON)
                  </button>
                  <button
                    type="button"
                    onClick={handleResetData}
                    className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                      resetConfirm
                        ? "bg-rose-600 text-white font-bold"
                        : "text-slate-400 hover:text-rose-400 bg-white/5 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    <span>🗑️</span> {resetConfirm ? "Click Again to Confirm Reset" : "Erase Local Progress"}
                  </button>
                </div>
                {exportNotice && (
                  <p className="text-[10px] text-emerald-400 text-center font-mono">
                    ✓ Data package exported successfully!
                  </p>
                )}
              </div>
            </div>
          </aside>

          {/* Sections List */}
          <div className="lg:col-span-8 space-y-6">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 p-6 sm:p-7 rounded-2xl bg-slate-900/50 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all shadow-lg"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl p-2 rounded-xl bg-white/5 border border-white/10">
                      {section.icon}
                    </span>
                    <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {section.title}
                    </h2>
                  </div>
                  {section.badge && (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {section.badge}
                    </span>
                  )}
                </div>

                {section.content}
              </section>
            ))}

            {/* Bottom Actions */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-emerald-950/40 border border-cyan-500/30 text-center space-y-3">
              <span className="text-3xl">🌐</span>
              <h3 className="text-lg font-bold text-white">Your Privacy is Protected</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                Enjoy unencumbered coding and self-paced technical mastery on a platform designed to honor your digital rights.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 shadow-lg transition-all"
                >
                  Explore Course Catalog →
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/terms")}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                >
                  View Terms & Conditions
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-950 py-8 px-4 sm:px-6 mt-16 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} SkillBase Education Global Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <button onClick={() => navigate("/terms")} className="text-slate-400 hover:text-white transition-colors">Terms of Service</button>
            <button onClick={() => navigate("/privacy")} className="text-slate-400 hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => navigate("/")} className="text-slate-400 hover:text-white transition-colors">Curriculum</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
