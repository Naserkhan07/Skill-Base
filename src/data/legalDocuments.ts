export interface LegalSection {
  id: string;
  title: string;
  badge?: string;
  icon?: string;
  paragraphs: string[];
  callout?: {
    type: "info" | "tip" | "warning";
    title: string;
    text: string;
  };
  bullets?: string[];
}

export interface LegalDocument {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: "Agreements" | "Privacy & Data" | "Commerce" | "Community";
  badge: string;
  icon: string;
  summary: string;
  lastUpdated: string;
  effectiveDate: string;
  version: string;
  readingTime: string;
  sections: LegalSection[];
}

export const legalDocuments: LegalDocument[] = [
  {
    id: "terms",
    slug: "/terms",
    title: "Terms and Conditions",
    shortTitle: "Terms",
    category: "Agreements",
    badge: "Binding Agreement",
    icon: "📜",
    summary:
      "Defines the rules, acceptable use, intellectual property rights, and code execution policies governing your use of the SkillBase platform.",
    lastUpdated: "October 2026",
    effectiveDate: "October 2, 2026",
    version: "v3.2.0",
    readingTime: "7 min read",
    sections: [
      {
        id: "acceptance",
        title: "1. Acceptance of Terms",
        badge: "Core",
        icon: "📜",
        paragraphs: [
          'By accessing or using SkillBase ("the Platform", "we", "our", or "us"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms in their entirety, you must discontinue your use of our services immediately.',
          "These Terms apply to all visitors, registered learners, software developers, educators, and enterprise teams who access our interactive tutorials, code sandboxes, and learning assessment suites.",
        ],
        callout: {
          type: "info",
          title: "Educational Commitment",
          text: "SkillBase is engineered with a practice-first pedagogical mission. Our services empower individuals worldwide with verified technological literacy and practical software development competence.",
        },
      },
      {
        id: "ip-licensing",
        title: "2. Intellectual Property & Code Licensing",
        badge: "Licensing",
        icon: "⚖️",
        paragraphs: [
          "All educational curricula, interactive explainers, concept diagrams, system architecture blueprints, and design systems hosted on SkillBase are the intellectual property of SkillBase or its licensors, protected under international copyright, trademark, and trade dress regulations.",
          "Code examples created by SkillBase for tutorial purposes are licensed under the MIT License, granting you broad freedom to use, modify, and integrate code snippets into your own non-commercial and commercial projects.",
        ],
        bullets: [
          "Tutorial prose, visual diagrams, and assessment question banks remain the proprietary copyrighted work of SkillBase.",
          "Student code written inside in-browser playgrounds remains 100% the property of the learner.",
          "You may not scrape, republish, or mass-distribute our curricula without written authorization.",
        ],
      },
      {
        id: "sandbox-policy",
        title: "3. In-Browser Sandboxes & Code Execution Policy",
        badge: "Safety",
        icon: "💻",
        paragraphs: [
          "SkillBase provides client-side and sandboxed container execution environments for practicing programming languages directly in your web browser. You agree to use these execution facilities strictly for lawful educational and exploratory purposes.",
          "You may not utilize SkillBase computational resources to execute denial-of-service tests, port scanning, malware distribution, cryptocurrency mining, credential stuffing, or unauthorized penetration testing against any remote or local infrastructure.",
        ],
      },
      {
        id: "user-accounts",
        title: "4. User Accounts, Authentication & Security",
        badge: "Security",
        icon: "🔐",
        paragraphs: [
          "When creating an account on SkillBase, you agree to provide truthful, accurate, and up-to-date credentials. You are solely responsible for maintaining the confidentiality of your credentials and for all activities occurring under your authenticated profile.",
          "SkillBase incorporates secure client-side persistence and cryptographic token session verification. You must notify SkillBase immediately upon discovering any unauthorized access or security breach involving your account.",
        ],
      },
      {
        id: "educational-disclaimer",
        title: "5. Educational Warranty Disclaimer",
        badge: "Warranty",
        icon: "⚠️",
        paragraphs: [
          'The Platform and all instructional content, code sandboxes, and technical references are provided on an "as-is" and "as-available" basis without warranties of any kind, whether express or implied.',
          "While we strive for technical accuracy and update curricula to reflect modern standards, SkillBase does not warrant that tutorial solutions or code snippets will meet every enterprise production constraint or operate error-free in custom mission-critical deployments.",
        ],
      },
      {
        id: "prohibited-activities",
        title: "6. Prohibited Activities",
        badge: "Rules",
        icon: "🚫",
        paragraphs: [
          "You agree not to bypass, disable, or circumvent any platform security controls, rate limiters, or authentication mechanisms.",
          "You may not automate excessive queries or scripts that degrade platform responsiveness for other learners.",
        ],
        bullets: [
          "Reverse engineering proprietary assessment scoring algorithms.",
          "Harassing community members, educators, or leaderboard participants.",
          "Attempting to inject malicious scripts into public collaborative playgrounds.",
        ],
      },
      {
        id: "limitation-liability",
        title: "7. Limitation of Liability",
        badge: "Legal",
        icon: "🛡️",
        paragraphs: [
          "To the maximum extent permitted by applicable law, SkillBase and its officers, directors, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, goodwill, or intangible losses arising from your use of the platform.",
        ],
      },
      {
        id: "modifications",
        title: "8. Amendments to Platform & Terms",
        badge: "Updates",
        icon: "🔄",
        paragraphs: [
          "SkillBase reserves the right to revise or modify these Terms at any time. When material changes are made, we will update the version number and effective date at the top of this document. Continued use of SkillBase following any modifications constitutes your formal acceptance of the revised Terms.",
        ],
      },
      {
        id: "governing-law",
        title: "9. Governing Law and Dispute Resolution",
        badge: "Jurisdiction",
        icon: "🏛️",
        paragraphs: [
          "These Terms and any dispute arising from or related to the use of SkillBase shall be governed by and construed in accordance with the laws of the State of Delaware and applicable United States federal laws, without regard to conflict of law principles.",
        ],
      },
      {
        id: "contact-legal",
        title: "10. Contact & Legal Notices",
        badge: "Contact",
        icon: "📬",
        paragraphs: [
          "For formal legal notices, licensing inquiries, or questions regarding these Terms, please contact our Legal & Compliance Department at legal@skillbase.dev or via our central Legal Center.",
        ],
      },
    ],
  },
  {
    id: "privacy",
    slug: "/privacy",
    title: "Privacy Policy",
    shortTitle: "Privacy",
    category: "Privacy & Data",
    badge: "Data Protection",
    icon: "🛡️",
    summary:
      "Explains our local-first data architecture, transparent data processing principles, and our strict zero-tracking, zero-ad policy.",
    lastUpdated: "October 2026",
    effectiveDate: "October 2, 2026",
    version: "v3.1.0",
    readingTime: "5 min read",
    sections: [
      {
        id: "data-minimization",
        title: "1. Data Minimization & Privacy Philosophy",
        badge: "Philosophy",
        icon: "🔒",
        paragraphs: [
          "At SkillBase, your privacy is a foundational design requirement, not an afterthought. We believe that learning to code should never require surrendering your personal data or digital privacy.",
          "We operate under strict data minimization guidelines: we only collect the minimum information strictly necessary to provide interactive lessons, preserve your learning progress, and maintain security.",
        ],
        callout: {
          type: "tip",
          title: "Zero Third-Party Advertising Tracker Promise",
          text: "SkillBase contains zero advertising tracking pixels, zero data broker analytics, and zero cross-site behavioral telemetry. Your educational journey belongs entirely to you.",
        },
      },
      {
        id: "information-processed",
        title: "2. Information We Process",
        badge: "Collection",
        icon: "📊",
        paragraphs: [
          "We clearly delineate between information you provide directly and technical data generated during browser interaction:",
        ],
        bullets: [
          "Account Profile: Email address, chosen display handle, and selected learning avatar when you register an account.",
          "Educational Progress: Completed lesson IDs, quiz scores, project submissions, and daily streak counters stored in your profile.",
          "Technical Diagnostics: HTTP request headers, IP address (truncated for DDoS defense), and crash diagnostics kept temporarily in secure server logs.",
        ],
      },
      {
        id: "local-first",
        title: "3. Local-First Architecture & Storage",
        badge: "Architecture",
        icon: "💾",
        paragraphs: [
          "SkillBase uses a local-first design paradigm. Code editor drafts, playground exercises, and cached offline tutorials reside directly inside your browser's localStorage and CacheStorage.",
          "This architecture means your draft code remains on your own device unless you explicitly hit save or submit an assessed project to your cloud profile.",
        ],
      },
      {
        id: "compliance-gdpr-ccpa",
        title: "4. Global Compliance (GDPR, CCPA/CPRA, UK-GDPR)",
        badge: "Compliance",
        icon: "🌐",
        paragraphs: [
          "Regardless of your geographic location, SkillBase extends full GDPR and CCPA privacy protections to all registered learners and anonymous visitors.",
          "Our lawful basis for processing under GDPR Article 6 includes performance of contract (delivering requested tutorials) and legitimate interest (securing platform integrity against abuse).",
        ],
      },
      {
        id: "data-rights",
        title: "5. Your Privacy Rights & Self-Service Export",
        badge: "Rights",
        icon: "👤",
        paragraphs: [
          "You retain absolute control over your educational profile and data. You hold the following enforceable rights:",
        ],
        bullets: [
          "Right of Access & Portability: Download your entire learning history, code drafts, and assessment records in machine-readable JSON format with one click.",
          "Right to Rectification: Modify your display name, email, or credentials at any time in your Learner Profile.",
          "Right to Erasure ('Right to be Forgotten'): Instantly delete your profile, progress metrics, and associated records.",
        ],
      },
      {
        id: "children-privacy",
        title: "6. Children's Privacy (COPPA Compliance)",
        badge: "Youth Safety",
        icon: "👶",
        paragraphs: [
          "SkillBase is built to provide safe programming education. We do not knowingly collect personal identifiers from children under the age of 13 without verified parental or institutional consent.",
          "If we become aware that a child under 13 has registered without verified authorization, we promptly purge associated identifiers from active databases.",
        ],
      },
      {
        id: "contact-dpo",
        title: "7. Data Protection Office Contact",
        badge: "Contact",
        icon: "✉️",
        paragraphs: [
          "If you have questions, exercise requests, or regulatory inquiries regarding your data rights, contact our Data Protection Officer directly at privacy@skillbase.dev.",
        ],
      },
    ],
  },
  {
    id: "cookies",
    slug: "/cookies",
    title: "Cookie & Storage Policy",
    shortTitle: "Cookies",
    category: "Privacy & Data",
    badge: "Browser Storage",
    icon: "🍪",
    summary:
      "Details how SkillBase utilizes cookies, localStorage, and Service Workers strictly for authentication and high-speed offline caching.",
    lastUpdated: "October 2026",
    effectiveDate: "October 2, 2026",
    version: "v2.4.0",
    readingTime: "4 min read",
    sections: [
      {
        id: "what-are-cookies",
        title: "1. What Are Cookies & Web Storage?",
        badge: "Basics",
        icon: "🔍",
        paragraphs: [
          "Cookies and Web Storage technologies (such as localStorage and IndexedDB) are small data files placed on your device by your web browser when visiting web applications.",
          "They enable modern websites to remember your session state, authenticate your credentials securely, store your code playground edits, and deliver fast offline response times.",
        ],
      },
      {
        id: "how-we-use-storage",
        title: "2. How SkillBase Uses Storage",
        badge: "Usage",
        icon: "⚙️",
        paragraphs: [
          "Unlike standard commercial websites, SkillBase does NOT use third-party advertising cookies, retargeting pixels, or cross-domain tracking beacons.",
          "Every item of data stored on your device serves a direct functional or performance purpose for your interactive coding tutorials.",
        ],
        callout: {
          type: "info",
          title: "Strictly Functional Storage",
          text: "We do not sell, rent, or lease any browser storage identifiers to marketing networks, brokers, or external advertising conglomerates.",
        },
      },
      {
        id: "storage-breakdown",
        title: "3. Detailed Storage Breakdown",
        badge: "Audit",
        icon: "📋",
        paragraphs: [
          "Here is the comprehensive inventory of storage keys utilized by the SkillBase platform:",
        ],
        bullets: [
          "skillbase_auth_user: Stores your current authenticated session token, user ID, and username.",
          "skillbase_learner_state: Caches your visited tutorial path, completed lessons, daily streaks, and topic badges.",
          "skillbase_cookie_consent: Records your choice regarding storage preferences so you are not prompted repeatedly.",
          "skillbase-v1 (CacheStorage): Stores static CDN fonts, web assets, and tutorial markdown for instantaneous sub-second page loads.",
        ],
      },
      {
        id: "service-worker-caching",
        title: "4. Service Worker Caching & Offline Capabilities",
        badge: "Performance",
        icon: "⚡",
        paragraphs: [
          "SkillBase operates a progressive Web Service Worker (sw.js). When you browse lessons, tutorials are saved to your browser's local CacheStorage using a Stale-While-Revalidate caching strategy.",
          "This ensures that even during intermittent connectivity, your code sandboxes and reading materials open immediately without network delay.",
        ],
      },
      {
        id: "managing-cookies",
        title: "5. Managing & Clearing Storage in Your Browser",
        badge: "Controls",
        icon: "🎛️",
        paragraphs: [
          "You have full autonomy over your browser storage. You can inspect, modify, or delete all SkillBase storage at any time through your browser's Developer Tools or Privacy Settings.",
          "You can also use the Reset Local Progress button in our Privacy Policy page to wipe all client-side storage keys in a single action.",
        ],
      },
    ],
  },
  {
    id: "refund-policy",
    slug: "/refund-policy",
    title: "Refund & Cancellation Policy",
    shortTitle: "Refunds",
    category: "Commerce",
    badge: "Billing Terms",
    icon: "💳",
    summary:
      "Our transparent 14-day money-back guarantee, subscription cancellation terms, and dispute resolution guidelines for paid features.",
    lastUpdated: "October 2026",
    effectiveDate: "October 2, 2026",
    version: "v2.0.0",
    readingTime: "4 min read",
    sections: [
      {
        id: "free-vs-pro",
        title: "1. Free Educational Access & Pro Upgrades",
        badge: "Overview",
        icon: "🎓",
        paragraphs: [
          "The vast majority of SkillBase programming tutorials, atomic concept maps, and code sandboxes are completely free and openly accessible without charge or required payment.",
          "For advanced features—such as enterprise cloud compute sandboxes, verified graduation certificates, and prioritized instructor review—SkillBase offers optional paid Pro tiers.",
        ],
      },
      {
        id: "14-day-guarantee",
        title: "2. 14-Day Money-Back Guarantee",
        badge: "Guarantee",
        icon: "🛡️",
        paragraphs: [
          "We want you to be completely satisfied with your learning investments. If you purchase any SkillBase Pro subscription or verified certification pack, you are eligible for a 100% full refund within 14 calendar days of your initial purchase date.",
          "No convoluted questionnaires or mandatory surveys are required. Simply submit a request to our billing support within the 14-day window.",
        ],
        callout: {
          type: "tip",
          title: "Hassle-Free Processing",
          text: "Refunds requested within the 14-day window are processed automatically without penalty or cancellation charges.",
        },
      },
      {
        id: "how-to-request",
        title: "3. How to Request a Refund",
        badge: "Instructions",
        icon: "📝",
        paragraphs: [
          "To request a refund, email billing@skillbase.dev from the email address associated with your SkillBase account.",
          "Please include your account username and order reference number. Our billing department handles all requests within 1 to 2 business days.",
        ],
      },
      {
        id: "subscriptions-cancellation",
        title: "4. Subscription Renewals & Cancellation",
        badge: "Subscriptions",
        icon: "🔄",
        paragraphs: [
          "Subscriptions renew automatically at the conclusion of each billing period (monthly or annually) unless canceled prior to the renewal date.",
          "You can cancel your subscription at any time with immediate effect via your Profile Account Settings. Upon cancellation, you retain access to all paid features until the end of your current paid billing period.",
        ],
      },
      {
        id: "chargebacks-fraud",
        title: "5. Chargebacks & Payment Disputes",
        badge: "Disputes",
        icon: "⚖️",
        paragraphs: [
          "We encourage you to contact us directly prior to initiating a bank chargeback. In the vast majority of cases, our billing team can process your refund much faster than bank dispute proceedings.",
        ],
      },
    ],
  },
  {
    id: "user-agreement",
    slug: "/user-agreement",
    title: "User Agreement & Code of Conduct",
    shortTitle: "User Agreement",
    category: "Community",
    badge: "Community Standards",
    icon: "🤝",
    summary:
      "Standards of behavior, ethical code sharing, community guidelines, and platform fair-use commitments for all SkillBase learners.",
    lastUpdated: "October 2026",
    effectiveDate: "October 2, 2026",
    version: "v2.1.0",
    readingTime: "5 min read",
    sections: [
      {
        id: "agreement-purpose",
        title: "1. Purpose of the User Agreement",
        badge: "Purpose",
        icon: "🎯",
        paragraphs: [
          "SkillBase is a supportive, collaborative community of aspiring and professional programmers, system architects, and tech enthusiasts.",
          "This User Agreement sets expectations for respectful community interaction, intellectual honesty, and responsible platform utilization.",
        ],
      },
      {
        id: "code-of-conduct",
        title: "2. Community Code of Conduct",
        badge: "Conduct",
        icon: "🌟",
        paragraphs: [
          "All learners must maintain a constructive, respectful environment. We strictly prohibit harassment, discriminatory language, hate speech, offensive avatar imagery, or intimidation of any participant.",
          "Technical discussions, code reviews, and leaderboard interactions should be supportive, educational, and focused on helping each other grow.",
        ],
        bullets: [
          "Be welcoming to learners of all skill levels, backgrounds, and languages.",
          "Give constructive feedback on submitted code and project solutions.",
          "Respect differing architectural opinions and coding paradigms.",
        ],
      },
      {
        id: "academic-integrity",
        title: "3. Academic Integrity & Assessment Policy",
        badge: "Integrity",
        icon: "📐",
        paragraphs: [
          "While collaboration is encouraged, assessments and quizzes are intended to measure your personal mastery of core programming principles.",
          "You may not employ automated bots, scraped answer keys, or shared answer sheets to artificially inflate leaderboard standings or falsify course completion badges.",
        ],
      },
      {
        id: "fair-use-limits",
        title: "4. Fair Use & Execution Resource Quotas",
        badge: "Fair Use",
        icon: "⚡",
        paragraphs: [
          "SkillBase provides computing resources to compile and execute code in sandboxes. To protect platform availability for all students, reasonable concurrency and execution time limits are enforced.",
          "Intentionally writing infinite loops, memory exhaustion scripts, or automated scraping scripts designed to stall platform workers is a violation of this agreement.",
        ],
      },
      {
        id: "enforcement-actions",
        title: "5. Enforcement & Account Actions",
        badge: "Enforcement",
        icon: "🛡️",
        paragraphs: [
          "Failure to adhere to this User Agreement may result in formal warnings, score adjustments on public leaderboards, temporary account suspension, or permanent termination of platform access.",
          "We investigate reported violations with impartiality and provide an appeal process for contested enforcement actions via community@skillbase.dev.",
        ],
      },
    ],
  },
];

export const legalDocumentsMap: Record<string, LegalDocument> = legalDocuments.reduce(
  (acc, doc) => {
    acc[doc.id] = doc;
    acc[doc.slug] = doc;
    return acc;
  },
  {} as Record<string, LegalDocument>
);
