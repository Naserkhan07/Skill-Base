import type { CourseProfile } from "./types";

export const graphqlProfile: CourseProfile = {
  "label": "GraphQL",
  "icon": "🌸",
  "color": "#e10098",
  "overview": "Master modern GraphQL from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of GraphQL",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "GraphQL Demonstration",
      "language": "graphql",
      "code": "// GraphQL Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & GraphQL fundamentals",
      "topics": [
        "GraphQL fundamentals",
        "Schema",
        "Types",
        "Scalars",
        "Objects",
        "Interfaces"
      ]
    },
    {
      "title": "2. Unions & Arguments",
      "topics": [
        "Unions",
        "Enums",
        "Input types",
        "Queries",
        "Fields",
        "Arguments"
      ]
    },
    {
      "title": "3. Variables & Subscriptions",
      "topics": [
        "Variables",
        "Aliases",
        "Fragments",
        "Directives",
        "Mutations",
        "Subscriptions"
      ]
    },
    {
      "title": "4. Validation & Responses",
      "topics": [
        "Validation",
        "Execution",
        "Resolvers",
        "Context",
        "Errors",
        "Responses"
      ]
    },
    {
      "title": "5. Introspection & Authentication",
      "topics": [
        "Introspection",
        "Schema design",
        "Pagination",
        "Filtering",
        "Sorting",
        "Authentication"
      ]
    },
    {
      "title": "6. Authorization & Schema stitching",
      "topics": [
        "Authorization",
        "DataLoader",
        "N+1 problem",
        "Caching",
        "Federation",
        "Schema stitching"
      ]
    },
    {
      "title": "7. File uploads & Testing",
      "topics": [
        "File uploads",
        "WebSockets",
        "Security",
        "Complexity limits",
        "Rate limiting",
        "Testing"
      ]
    },
    {
      "title": "8. Client libraries & Production architecture",
      "topics": [
        "Client libraries",
        "Server implementation",
        "Production architecture"
      ]
    }
  ]
};
