import type { CourseProfile } from "./types";

export const fastapiProfile: CourseProfile = {
  "label": "FastAPI",
  "icon": "⚡",
  "color": "#05998b",
  "overview": "Master modern FastAPI from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of FastAPI",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "FastAPI Demonstration",
      "language": "fastapi",
      "code": "// FastAPI Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & HTTP fundamentals",
      "topics": [
        "HTTP fundamentals",
        "ASGI",
        "Project setup",
        "Application",
        "Routes",
        "Path operations"
      ]
    },
    {
      "title": "2. Path parameters & Forms",
      "topics": [
        "Path parameters",
        "Query parameters",
        "Request bodies",
        "Headers",
        "Cookies",
        "Forms"
      ]
    },
    {
      "title": "3. File uploads & Status codes",
      "topics": [
        "File uploads",
        "Pydantic",
        "Validation",
        "Serialization",
        "Response models",
        "Status codes"
      ]
    },
    {
      "title": "4. Error handling & API keys",
      "topics": [
        "Error handling",
        "Dependency injection",
        "Security dependencies",
        "OAuth2",
        "JWT",
        "API keys"
      ]
    },
    {
      "title": "5. CORS & WebSockets",
      "topics": [
        "CORS",
        "Middleware",
        "Background tasks",
        "Lifespan",
        "Async endpoints",
        "WebSockets"
      ]
    },
    {
      "title": "6. Streaming & SQLAlchemy",
      "topics": [
        "Streaming",
        "OpenAPI",
        "Swagger",
        "ReDoc",
        "Database integration",
        "SQLAlchemy"
      ]
    },
    {
      "title": "7. Alembic & Docker",
      "topics": [
        "Alembic",
        "Testing",
        "Deployment",
        "Uvicorn",
        "Gunicorn",
        "Docker"
      ]
    },
    {
      "title": "8. Performance & Security",
      "topics": [
        "Performance",
        "Security"
      ]
    }
  ]
};
