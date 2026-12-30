import type { CourseProfile } from "./types";

export const mongodbProfile: CourseProfile = {
  "label": "MongoDB",
  "icon": "🍃",
  "color": "#13aa52",
  "overview": "Master modern MongoDB from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of MongoDB",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "MongoDB Demonstration",
      "language": "mongodb",
      "code": "// MongoDB Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & NoSQL concepts",
      "topics": [
        "NoSQL concepts",
        "Documents",
        "BSON",
        "Collections",
        "CRUD",
        "Query operators"
      ]
    },
    {
      "title": "2. Projection & Embedded documents",
      "topics": [
        "Projection",
        "Sorting",
        "Pagination",
        "Updates",
        "Arrays",
        "Embedded documents"
      ]
    },
    {
      "title": "3. Data modeling & Text indexes",
      "topics": [
        "Data modeling",
        "References",
        "Schema validation",
        "Indexes",
        "Compound indexes",
        "Text indexes"
      ]
    },
    {
      "title": "4. Geospatial indexes & $group",
      "topics": [
        "Geospatial indexes",
        "Aggregation",
        "Pipeline stages",
        "$lookup",
        "$facet",
        "$group"
      ]
    },
    {
      "title": "5. $unwind & Replication",
      "topics": [
        "$unwind",
        "Transactions",
        "Change streams",
        "Time-series collections",
        "GridFS",
        "Replication"
      ]
    },
    {
      "title": "6. Replica sets & Security",
      "topics": [
        "Replica sets",
        "Read/write concerns",
        "Sharding",
        "Storage",
        "Administration",
        "Security"
      ]
    },
    {
      "title": "7. Authentication & Performance",
      "topics": [
        "Authentication",
        "Authorization",
        "Encryption",
        "Backups",
        "Atlas",
        "Performance"
      ]
    },
    {
      "title": "8. Drivers",
      "topics": [
        "Drivers"
      ]
    }
  ]
};
