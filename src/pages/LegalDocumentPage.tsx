import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import { legalDocuments, legalDocumentsMap, LegalDocument } from "../data/legalDocuments";
import NotFoundPage from "./NotFoundPage";

interface LegalDocumentPageProps {
  docId?: string;
}

export default function LegalDocumentPage({ docId: propDocId }: LegalDocumentPageProps) {
  const { docId: paramDocId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Resolve document by prop, param, or pathname
  const currentDoc: LegalDocument | undefined =
    (propDocId && legalDocumentsMap[propDocId]) ||
    (paramDocId && legalDocumentsMap[paramDocId]) ||
    legalDocumentsMap[location.pathname] ||
    legalDocuments.find((d) => d.slug === location.pathname);

  const [activeSection, setActiveSection] = useState<string>("");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (currentDoc && currentDoc.sections.length > 0) {
      setActiveSection(currentDoc.sections[0].id);
    }
  }, [currentDoc?.id, location.pathname]);

  if (!currentDoc) {
    return <NotFoundPage />;
  }

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Other documents for bottom cross-navigation
  const otherDocs = legalDocuments.filter((d) => d.id !== currentDoc.id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Glass Navigation Bar */}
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
            <Link to="/legal" className="hover:text-indigo-400 transition-colors">
              Legal Center
            </Link>
            <span>/</span>
            <span className="text-slate-200">{currentDoc.shortTitle}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/legal"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
          >
            <span>📚</span>
            <span>All Documents</span>
          </Link>
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
            title="Copy document URL"
          >
            <span>{copiedLink ? "✓" : "🔗"}</span>
            <span className="hidden sm:inline">
              {copiedLink ? "Link Copied!" : "Share Link"}
            </span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
            title="Print or save as PDF"
          >
            <span>🖨️</span>
            <span className="hidden sm:inline">Print / PDF</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-indigo-950/30 via-slate-950 to-slate-950 py-12 sm:py-16 px-4 sm:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent_50%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5">
              <span>{currentDoc.icon}</span>
              <span>{currentDoc.badge}</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-slate-400 font-mono">
              {currentDoc.version}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-slate-400 font-mono">
              ⏱️ {currentDoc.readingTime}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-slate-400 font-mono">
              Effective: {currentDoc.effectiveDate}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            {currentDoc.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {currentDoc.summary}
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Navigation: ONLY this document's sections */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Contents ({currentDoc.sections.length})
                </h2>
                <span className="text-[10px] text-indigo-400 font-mono">
                  {currentDoc.shortTitle}
                </span>
              </div>
              <nav className="space-y-1">
                {currentDoc.sections.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollTo(section.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-between group cursor-pointer ${
                        isActive
                          ? "bg-indigo-600/30 text-white border border-indigo-500/40 font-semibold shadow-sm"
                          : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                      }`}
                    >
                      <span className="truncate pr-2">{section.title}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Quick Link to Central Legal Center */}
            <div className="rounded-2xl bg-gradient-to-br from-indigo-950/40 to-slate-900/40 border border-indigo-500/20 p-4">
              <h3 className="text-xs font-bold text-white mb-1.5 flex items-center gap-1.5">
                <span>📚</span>
                <span>Legal & Compliance Catalog</span>
              </h3>
              <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
                Need to review other policies? Every agreement on SkillBase has its own dedicated page.
              </p>
              <Link
                to="/legal"
                className="w-full py-2 px-3 rounded-lg text-xs font-semibold text-center bg-indigo-600 hover:bg-indigo-500 text-white transition-colors block"
              >
                Browse All Documents →
              </Link>
            </div>
          </aside>

          {/* Main Legal Sections: Dedicated to ONLY this document */}
          <main className="lg:col-span-8 space-y-6">
            {currentDoc.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 backdrop-blur-sm scroll-mt-24 transition-all hover:border-white/20 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  {section.icon && (
                    <span className="text-xl p-2 rounded-lg bg-white/5 border border-white/10">
                      {section.icon}
                    </span>
                  )}
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {section.title}
                  </h3>
                </div>

                <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 border-l-2 border-indigo-500/40 pl-4 text-xs sm:text-sm text-slate-300">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-indigo-400 mt-0.5">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div
                    className={`mt-4 p-4 rounded-xl border text-xs leading-relaxed ${
                      section.callout.type === "tip"
                        ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-200"
                        : section.callout.type === "warning"
                        ? "bg-amber-950/40 border-amber-500/30 text-amber-200"
                        : "bg-indigo-950/40 border-indigo-500/30 text-indigo-200"
                    }`}
                  >
                    <strong className="block mb-1 font-bold">
                      {section.callout.title}
                    </strong>
                    {section.callout.text}
                  </div>
                )}
              </section>
            ))}

            {/* Bottom Cross-Reference Cards to Other Dedicated Documents */}
            <div className="pt-8 border-t border-white/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Other Dedicated Legal Documents
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {otherDocs.map((doc) => (
                  <Link
                    key={doc.id}
                    to={doc.slug}
                    className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 hover:border-indigo-500/40 transition-all flex items-start gap-3 group"
                  >
                    <span className="text-2xl">{doc.icon}</span>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-white group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
                        <span className="truncate">{doc.title}</span>
                        <span className="text-xs text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                          →
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">
                        {doc.summary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
