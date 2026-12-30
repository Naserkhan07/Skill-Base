import type { CourseProfile } from "./types";

export const sqlProfile: CourseProfile = {
  "label": "SQL",
  "icon": "🗄️",
  "color": "#e38c00",
  "overview": "Master modern SQL from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of SQL",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "SQL Demonstration",
      "language": "sql",
      "code": "// SQL Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Relational model",
      "topics": [
        "Relational model",
        "Tables",
        "Rows",
        "Columns",
        "Domains",
        "types"
      ]
    },
    {
      "title": "2. SQL syntax & OFFSET",
      "topics": [
        "SQL syntax",
        "SELECT",
        "WHERE",
        "ORDER BY",
        "LIMIT",
        "OFFSET"
      ]
    },
    {
      "title": "3. DISTINCT & UPDATE",
      "topics": [
        "DISTINCT",
        "Expressions",
        "CASE",
        "NULL",
        "INSERT",
        "UPDATE"
      ]
    },
    {
      "title": "4. DELETE & Unique",
      "topics": [
        "DELETE",
        "MERGE",
        "Constraints",
        "Primary keys",
        "Foreign keys",
        "Unique"
      ]
    },
    {
      "title": "5. Check & Full",
      "topics": [
        "Check",
        "Joins",
        "Inner",
        "Left",
        "Right",
        "Full"
      ]
    },
    {
      "title": "6. Cross & Recursive CTEs",
      "topics": [
        "Cross",
        "Self joins",
        "Subqueries",
        "Correlated subqueries",
        "CTEs",
        "Recursive CTEs"
      ]
    },
    {
      "title": "7. Aggregation & Materialized views",
      "topics": [
        "Aggregation",
        "GROUP BY",
        "HAVING",
        "Window functions",
        "Views",
        "Materialized views"
      ]
    },
    {
      "title": "8. Transactions & Indexes",
      "topics": [
        "Transactions",
        "ACID",
        "Isolation levels",
        "Locks",
        "Deadlocks",
        "Indexes"
      ]
    },
    {
      "title": "9. B-tree & Normalization",
      "topics": [
        "B-tree",
        "Hash",
        "Full-text",
        "Query plans",
        "Optimization",
        "Normalization"
      ]
    },
    {
      "title": "10. Denormalization & Temporal data",
      "topics": [
        "Denormalization",
        "Stored procedures",
        "Functions",
        "Triggers",
        "JSON",
        "Temporal data"
      ]
    },
    {
      "title": "11. Security & recovery",
      "topics": [
        "Security",
        "Roles",
        "Permissions",
        "Backup",
        "recovery"
      ]
    }
  ]
};
