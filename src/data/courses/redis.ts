import type { CourseProfile } from "./types";

export const redisProfile: CourseProfile = {
  "label": "Redis",
  "icon": "🔴",
  "color": "#d82c20",
  "overview": "Master modern Redis from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Redis",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Redis Demonstration",
      "language": "redis",
      "code": "// Redis Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Redis architecture",
      "topics": [
        "Redis architecture",
        "CLI",
        "Strings",
        "Bitmaps",
        "Bitfields",
        "Lists"
      ]
    },
    {
      "title": "2. Sets & Geospatial data",
      "topics": [
        "Sets",
        "Sorted sets",
        "Hashes",
        "Streams",
        "JSON",
        "Geospatial data"
      ]
    },
    {
      "title": "3. Probabilistic structures & Transactions",
      "topics": [
        "Probabilistic structures",
        "Time series",
        "Vector sets",
        "Expiration",
        "TTL",
        "Transactions"
      ]
    },
    {
      "title": "4. Pipelines & Consumer groups",
      "topics": [
        "Pipelines",
        "Lua",
        "Functions",
        "Pub",
        "Sub",
        "Consumer groups"
      ]
    },
    {
      "title": "5. Caching & Leaderboards",
      "topics": [
        "Caching",
        "Sessions",
        "Queues",
        "Rate limiting",
        "Distributed locks",
        "Leaderboards"
      ]
    },
    {
      "title": "6. Search & Sentinel",
      "topics": [
        "Search",
        "Persistence",
        "RDB",
        "AOF",
        "Replication",
        "Sentinel"
      ]
    },
    {
      "title": "7. Cluster & Performance",
      "topics": [
        "Cluster",
        "Security",
        "ACL",
        "TLS",
        "Monitoring",
        "Performance"
      ]
    }
  ]
};
