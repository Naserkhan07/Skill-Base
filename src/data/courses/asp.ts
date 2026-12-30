import type { CourseProfile } from "./types";

export const aspProfile: CourseProfile = {
  "label": "ASP.NET Core",
  "icon": "🟣",
  "color": "#512bd4",
  "overview": "Master modern ASP.NET Core from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of ASP.NET Core",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "ASP.NET Core Demonstration",
      "language": "asp",
      "code": "// ASP.NET Core Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & .NET",
      "topics": [
        ".NET",
        "CLR",
        "Project structure",
        "Configuration",
        "Dependency injection",
        "Middleware"
      ]
    },
    {
      "title": "2. Routing & MVC",
      "topics": [
        "Routing",
        "Controllers",
        "Minimal APIs",
        "Razor",
        "Razor Pages",
        "MVC"
      ]
    },
    {
      "title": "3. Model binding & ASP.NET Identity",
      "topics": [
        "Model binding",
        "Validation",
        "Filters",
        "Authentication",
        "Authorization",
        "ASP.NET Identity"
      ]
    },
    {
      "title": "4. Cookies & Caching",
      "topics": [
        "Cookies",
        "JWT",
        "OAuth",
        "OIDC",
        "Session",
        "Caching"
      ]
    },
    {
      "title": "5. Response caching & SignalR",
      "topics": [
        "Response caching",
        "Distributed caching",
        "HTTP",
        "REST",
        "OpenAPI",
        "SignalR"
      ]
    },
    {
      "title": "6. WebSockets & Configuration",
      "topics": [
        "WebSockets",
        "Entity Framework Core",
        "LINQ",
        "Database migrations",
        "Logging",
        "Configuration"
      ]
    },
    {
      "title": "7. Options pattern & Integration testing",
      "topics": [
        "Options pattern",
        "Health checks",
        "Background services",
        "Hosted services",
        "Testing",
        "Integration testing"
      ]
    },
    {
      "title": "8. Security & Azure",
      "topics": [
        "Security",
        "Performance",
        "AOT",
        "Docker",
        "Deployment",
        "Azure"
      ]
    },
    {
      "title": "9. Cloud architecture",
      "topics": [
        "Cloud architecture"
      ]
    }
  ]
};
