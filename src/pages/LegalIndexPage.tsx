import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import { legalDocuments } from "../data/legalDocuments";

export default function LegalIndexPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "Agreements", "Privacy & Data", "Commerce", "Community"];

  const filteredDocs = useMemo(() => {
    return legalDocuments.filter((doc) => {
      const matchesCategory =
        selectedCategory === "All" || doc.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !query ||
        doc.title.toLowerCase().includes(query) ||
        doc.summary.toLowerCase().includes(query) ||
        doc.sections.some((s) => s.title.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between transition-all">
        <div className="flex items-center gap-4">
          <BrandLogo
            theme="dark"
            size="sm"
            showTagline={false}
            onClick={() => navigate("/")}
          />
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-medium border-l border-white/10 pl-4">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-200">Legal & Documents Center</span>
          </div>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
        >
          <span>🏠</span>
          <span>Back to Home</span>
        </Link>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-indigo-950/40 via-slate-950 to-slate-950 py-14 sm:py-20 px-4 sm:px-8 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.2),transparent_60%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 mb-4">
            <span>⚖️</span>
            <span>Compliance & Transparency Center</span>
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Legal & Document Index
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Every legal agreement, privacy notice, contract, and platform policy has its own dedicated page. Review documents with complete transparency.
          </p>

          {/* Search Box */}
          <div className="max-w-xl mx-auto relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search legal documents, policies, or topics..."
              className="w-full bg-white/[0.05] hover:bg-white/[0.08] focus:bg-white/[0.12] border border-white/15 focus:border-indigo-500/60 rounded-2xl py-3 px-5 pl-12 text-sm text-white placeholder-slate-400 focus:outline-none transition-all shadow-inner"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base pointer-events-none">
              🔍
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Catalog Section */}
      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-12">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105"
                    : "bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Document Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocs.map((doc) => (
            <article
              key={doc.id}
              className="rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-indigo-500/40 p-6 sm:p-7 backdrop-blur-sm transition-all duration-200 flex flex-col justify-between group shadow-sm hover:shadow-xl hover:shadow-indigo-950/40"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {doc.icon}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {doc.badge}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors mb-2">
                  {doc.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 line-clamp-3">
                  {doc.summary}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-4 border-t border-white/10 mb-4">
                  <span>Version {doc.version}</span>
                  <span>Updated {doc.lastUpdated}</span>
                </div>

                <Link
                  to={doc.slug}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-center bg-indigo-600/80 hover:bg-indigo-600 text-white flex items-center justify-center gap-2 transition-all shadow-md group-hover:shadow-indigo-600/30"
                >
                  <span>Read {doc.shortTitle}</span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredDocs.length === 0 && (
          <div className="text-center py-16 rounded-2xl bg-white/[0.02] border border-white/10">
            <span className="text-4xl mb-3 block">🔍</span>
            <h3 className="text-lg font-bold text-white mb-1">
              No matching documents found
            </h3>
            <p className="text-sm text-slate-400">
              Try adjusting your search query or select another category.
            </p>
          </div>
        )}

        {/* Legal Principles & Trust Highlights */}
        <section className="mt-16 pt-12 border-t border-white/10">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 text-center mb-8">
            SkillBase Transparency & Compliance Commitments
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-2xl mb-2 block">🔒</span>
              <h4 className="text-sm font-bold text-white mb-1">
                Zero Ad Trackers
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                No third-party ad pixels or tracking brokers ever touch your educational journey.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-2xl mb-2 block">💾</span>
              <h4 className="text-sm font-bold text-white mb-1">
                Local-First Privacy
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Code sandbox drafts and quiz history remain stored locally in your browser.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-2xl mb-2 block">🌐</span>
              <h4 className="text-sm font-bold text-white mb-1">
                Global GDPR Standard
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Strict GDPR & CCPA rights granted uniformly to all learners worldwide.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-2xl mb-2 block">📥</span>
              <h4 className="text-sm font-bold text-white mb-1">
                Instant Data Export
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Download your entire learning history and code submissions in JSON at any time.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
