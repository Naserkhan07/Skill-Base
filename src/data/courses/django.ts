import type { CourseProfile } from "./types";

export const djangoProfile: CourseProfile = {
  "label": "Django",
  "icon": "🎸",
  "color": "#092e20",
  "overview": "Master modern Django from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Django",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Django Demonstration",
      "language": "django",
      "code": "// Django Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Django architecture",
      "topics": [
        "Django architecture",
        "Project",
        "app",
        "Settings",
        "URLs",
        "Views"
      ]
    },
    {
      "title": "2. Templates & Fields",
      "topics": [
        "Templates",
        "Template language",
        "Static files",
        "Media",
        "Models",
        "Fields"
      ]
    },
    {
      "title": "3. Relationships & Admin",
      "topics": [
        "Relationships",
        "ORM",
        "QuerySets",
        "Managers",
        "Migrations",
        "Admin"
      ]
    },
    {
      "title": "4. Forms & Permissions",
      "topics": [
        "Forms",
        "ModelForms",
        "Validation",
        "Authentication",
        "Authorization",
        "Permissions"
      ]
    },
    {
      "title": "5. Sessions & Generic views",
      "topics": [
        "Sessions",
        "Cookies",
        "Middleware",
        "Signals",
        "Class-based views",
        "Generic views"
      ]
    },
    {
      "title": "6. Context processors & Time zones",
      "topics": [
        "Context processors",
        "Caching",
        "Email",
        "Internationalization",
        "Localization",
        "Time zones"
      ]
    },
    {
      "title": "7. Async support & CSRF",
      "topics": [
        "Async support",
        "ASGI",
        "WSGI",
        "Testing",
        "Security",
        "CSRF"
      ]
    },
    {
      "title": "8. XSS & Routers",
      "topics": [
        "XSS",
        "SQL injection protection",
        "Django REST Framework",
        "Serializers",
        "ViewSets",
        "Routers"
      ]
    },
    {
      "title": "9. API authentication & Performance",
      "topics": [
        "API authentication",
        "Deployment",
        "Scaling",
        "Performance"
      ]
    }
  ]
};
