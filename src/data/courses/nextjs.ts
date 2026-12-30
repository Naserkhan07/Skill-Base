import type { CourseProfile } from "./types";

export const nextjsProfile: CourseProfile = {
  "label": "Next.js",
  "icon": "▲",
  "color": "#000000",
  "overview": "Master modern Next.js from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Next.js",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Next.js Demonstration",
      "language": "nextjs",
      "code": "// Next.js Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & React prerequisites",
      "topics": [
        "React prerequisites",
        "Project setup",
        "App Router",
        "Pages Router",
        "File-based routing",
        "Layouts"
      ]
    },
    {
      "title": "2. Pages & Navigation",
      "topics": [
        "Pages",
        "Dynamic routes",
        "Route groups",
        "Parallel routes",
        "Intercepting routes",
        "Navigation"
      ]
    },
    {
      "title": "3. Linking & Caching",
      "topics": [
        "Linking",
        "Server Components",
        "Client Components",
        "Server Actions",
        "Data fetching",
        "Caching"
      ]
    },
    {
      "title": "4. Revalidation & Route handlers",
      "topics": [
        "Revalidation",
        "Streaming",
        "Suspense",
        "Loading UI",
        "Error handling",
        "Route handlers"
      ]
    },
    {
      "title": "5. Middleware & Metadata",
      "topics": [
        "Middleware",
        "Cookies",
        "Headers",
        "Authentication",
        "Authorization",
        "Metadata"
      ]
    },
    {
      "title": "6. SEO & Static generation",
      "topics": [
        "SEO",
        "Images",
        "Fonts",
        "CSS",
        "Tailwind",
        "Static generation"
      ]
    },
    {
      "title": "7. SSR & API integration",
      "topics": [
        "SSR",
        "ISR",
        "Edge",
        "runtime",
        "Database integration",
        "API integration"
      ]
    },
    {
      "title": "8. Webhooks & Deployment",
      "topics": [
        "Webhooks",
        "Environment variables",
        "Security",
        "Testing",
        "Performance",
        "Deployment"
      ]
    },
    {
      "title": "9. Vercel & Observability",
      "topics": [
        "Vercel",
        "Docker",
        "Observability"
      ]
    }
  ]
};
