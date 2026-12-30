import type { CourseProfile } from "./types";

export const postgresqlProfile: CourseProfile = {
  "label": "PostgreSQL",
  "icon": "🐘",
  "color": "#336791",
  "overview": "Master modern PostgreSQL from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of PostgreSQL",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "PostgreSQL Demonstration",
      "language": "postgresql",
      "code": "// PostgreSQL Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & PostgreSQL architecture",
      "topics": [
        "PostgreSQL architecture",
        "Installation",
        "Roles",
        "Schemas",
        "SQL",
        "Data types"
      ]
    },
    {
      "title": "2. Arrays & Composite types",
      "topics": [
        "Arrays",
        "JSON",
        "JSONB",
        "UUID",
        "Range types",
        "Composite types"
      ]
    },
    {
      "title": "3. Domains & Window functions",
      "topics": [
        "Domains",
        "Constraints",
        "Joins",
        "CTE",
        "Recursive CTE",
        "Window functions"
      ]
    },
    {
      "title": "4. Views & pgSQL",
      "topics": [
        "Views",
        "Materialized views",
        "Functions",
        "Procedures",
        "PL",
        "pgSQL"
      ]
    },
    {
      "title": "5. Triggers & Isolation",
      "topics": [
        "Triggers",
        "Extensions",
        "Full-text search",
        "Transactions",
        "MVCC",
        "Isolation"
      ]
    },
    {
      "title": "6. Locks & GiST",
      "topics": [
        "Locks",
        "Indexes",
        "B-tree",
        "Hash",
        "GIN",
        "GiST"
      ]
    },
    {
      "title": "7. BRIN & Streaming replication",
      "topics": [
        "BRIN",
        "Query planner",
        "EXPLAIN",
        "Partitioning",
        "Logical replication",
        "Streaming replication"
      ]
    },
    {
      "title": "8. Backup & Connection pooling",
      "topics": [
        "Backup",
        "Point-in-time recovery",
        "Security",
        "Row-level security",
        "Performance",
        "Connection pooling"
      ]
    }
  ]
};
