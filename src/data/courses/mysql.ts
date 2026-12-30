import type { CourseProfile } from "./types";

export const mysqlProfile: CourseProfile = {
  "label": "MySQL",
  "icon": "🐬",
  "color": "#00758f",
  "overview": "Master modern MySQL from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of MySQL",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "MySQL Demonstration",
      "language": "mysql",
      "code": "// MySQL Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & MySQL architecture",
      "topics": [
        "MySQL architecture",
        "Storage engines",
        "InnoDB",
        "MyISAM",
        "MySQL data types",
        "JSON"
      ]
    },
    {
      "title": "2. Generated columns & Procedures",
      "topics": [
        "Generated columns",
        "Full-text search",
        "CTE",
        "Window functions",
        "Views",
        "Procedures"
      ]
    },
    {
      "title": "3. Functions & Locking",
      "topics": [
        "Functions",
        "Triggers",
        "Events",
        "Transactions",
        "Isolation",
        "Locking"
      ]
    },
    {
      "title": "4. Indexes & GTID",
      "topics": [
        "Indexes",
        "EXPLAIN",
        "Optimizer",
        "Replication",
        "Binary logs",
        "GTID"
      ]
    },
    {
      "title": "5. Group replication & Roles",
      "topics": [
        "Group replication",
        "Partitioning",
        "Backup",
        "Restore",
        "Users",
        "Roles"
      ]
    },
    {
      "title": "6. Security & High availability",
      "topics": [
        "Security",
        "TLS",
        "Performance",
        "High availability"
      ]
    }
  ]
};
