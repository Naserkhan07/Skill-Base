import type { CourseProfile } from "./types";

export const nodejsProfile: CourseProfile = {
  "label": "Node.js",
  "icon": "🟩",
  "color": "#339933",
  "overview": "Master modern Node.js from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Node.js",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Node.js Demonstration",
      "language": "nodejs",
      "code": "// Node.js Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Node runtime",
      "topics": [
        "Node runtime",
        "V8",
        "Event loop",
        "Modules",
        "CommonJS",
        "ES modules"
      ]
    },
    {
      "title": "2. npm & Events",
      "topics": [
        "npm",
        "package.json",
        "Filesystem",
        "Paths",
        "URLs",
        "Events"
      ]
    },
    {
      "title": "3. Buffers & Child processes",
      "topics": [
        "Buffers",
        "Streams",
        "Backpressure",
        "Process",
        "Environment",
        "Child processes"
      ]
    },
    {
      "title": "4. Worker threads & 2",
      "topics": [
        "Worker threads",
        "Cluster",
        "HTTP",
        "HTTPS",
        "HTTP",
        "2"
      ]
    },
    {
      "title": "5. WebSockets & AbortController",
      "topics": [
        "WebSockets",
        "DNS",
        "TCP",
        "TLS",
        "Fetch",
        "AbortController"
      ]
    },
    {
      "title": "6. Timers & Middleware",
      "topics": [
        "Timers",
        "Async programming",
        "Promises",
        "Error handling",
        "Express",
        "Middleware"
      ]
    },
    {
      "title": "7. REST APIs & SQL",
      "topics": [
        "REST APIs",
        "Authentication",
        "Sessions",
        "JWT",
        "Databases",
        "SQL"
      ]
    },
    {
      "title": "8. MongoDB & Security",
      "topics": [
        "MongoDB",
        "Redis",
        "Testing",
        "Debugging",
        "Profiling",
        "Security"
      ]
    },
    {
      "title": "9. Performance & Docker",
      "topics": [
        "Performance",
        "Deployment",
        "Docker"
      ]
    }
  ]
};
