import type { CourseProfile } from "./types";

export const systemDesignProfile: CourseProfile = {
  "label": "System Design",
  "icon": "📐",
  "color": "#ff6f00",
  "overview": "Master modern System Design from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of System Design",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "System Design Demonstration",
      "language": "system-design",
      "code": "// System Design Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Fundamentals",
      "topics": [
        "Fundamentals",
        "Requirements",
        "Functional requirements",
        "Non-functional requirements",
        "Constraints",
        "Capacity estimation"
      ]
    },
    {
      "title": "2. Latency & Architecture",
      "topics": [
        "Latency",
        "Throughput",
        "Availability",
        "Reliability",
        "Scalability",
        "Architecture"
      ]
    },
    {
      "title": "3. Monolith & Serverless",
      "topics": [
        "Monolith",
        "Modular monolith",
        "Microservices",
        "SOA",
        "Event-driven systems",
        "Serverless"
      ]
    },
    {
      "title": "4. Layered architecture & Load balancers",
      "topics": [
        "Layered architecture",
        "Hexagonal architecture",
        "Infrastructure",
        "DNS",
        "CDN",
        "Load balancers"
      ]
    },
    {
      "title": "5. Reverse proxies & NoSQL",
      "topics": [
        "Reverse proxies",
        "API gateways",
        "Service discovery",
        "Data",
        "SQL",
        "NoSQL"
      ]
    },
    {
      "title": "6. Replication & Data lakes",
      "topics": [
        "Replication",
        "Sharding",
        "Partitioning",
        "Indexing",
        "Caching",
        "Data lakes"
      ]
    },
    {
      "title": "7. Warehouses & Consistency",
      "topics": [
        "Warehouses",
        "Event stores",
        "Distributed systems",
        "CAP",
        "PACELC",
        "Consistency"
      ]
    },
    {
      "title": "8. Consensus & Exactly-once/at-least-once",
      "topics": [
        "Consensus",
        "Leader election",
        "Quorums",
        "Distributed locks",
        "Idempotency",
        "Exactly-once/at-least-once"
      ]
    },
    {
      "title": "9. Event ordering & Fault tolerance",
      "topics": [
        "Event ordering",
        "Distributed transactions",
        "Saga",
        "Outbox pattern",
        "Reliability",
        "Fault tolerance"
      ]
    },
    {
      "title": "10. Redundancy & RPO",
      "topics": [
        "Redundancy",
        "Failover",
        "Backups",
        "Disaster recovery",
        "RTO",
        "RPO"
      ]
    },
    {
      "title": "11. SLO & Pub",
      "topics": [
        "SLO",
        "SLA",
        "Error budgets",
        "Messaging",
        "Queues",
        "Pub"
      ]
    },
    {
      "title": "12. Sub & Security",
      "topics": [
        "Sub",
        "Kafka",
        "RabbitMQ",
        "Streams",
        "Event sourcing",
        "Security"
      ]
    },
    {
      "title": "13. Authentication & Rate limiting",
      "topics": [
        "Authentication",
        "Authorization",
        "Encryption",
        "Secrets",
        "Zero trust",
        "Rate limiting"
      ]
    },
    {
      "title": "14. Operations & Alerting",
      "topics": [
        "Operations",
        "Logging",
        "Metrics",
        "Tracing",
        "Monitoring",
        "Alerting"
      ]
    },
    {
      "title": "15. Incident response & Chat",
      "topics": [
        "Incident response",
        "Capacity planning",
        "Cost management",
        "Design exercises",
        "URL shortener",
        "Chat"
      ]
    },
    {
      "title": "16. Social feed & Ride sharing",
      "topics": [
        "Social feed",
        "Search",
        "Payments",
        "File storage",
        "Video streaming",
        "Ride sharing"
      ]
    },
    {
      "title": "17. Notification systems & Distributed cache",
      "topics": [
        "Notification systems",
        "E-commerce",
        "Distributed cache"
      ]
    }
  ]
};
