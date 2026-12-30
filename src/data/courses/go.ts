import type { CourseProfile } from "./types";

export const goProfile: CourseProfile = {
  "label": "Go",
  "icon": "🐹",
  "color": "#00add8",
  "overview": "Master modern Go from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Go",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Go Demonstration",
      "language": "go",
      "code": "// Go Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Installation",
      "topics": [
        "Installation",
        "Workspace/module model",
        "Packages",
        "Imports",
        "Variables",
        "Constants"
      ]
    },
    {
      "title": "2. Types & Interfaces",
      "topics": [
        "Types",
        "Type inference",
        "Pointers",
        "Structs",
        "Methods",
        "Interfaces"
      ]
    },
    {
      "title": "3. Embedding & Panic",
      "topics": [
        "Embedding",
        "Functions",
        "Multiple returns",
        "Closures",
        "Defer",
        "Panic"
      ]
    },
    {
      "title": "4. recover & Maps",
      "topics": [
        "recover",
        "Conditions",
        "Loops",
        "Arrays",
        "Slices",
        "Maps"
      ]
    },
    {
      "title": "5. Strings & Error wrapping",
      "topics": [
        "Strings",
        "runes",
        "Generics",
        "Type parameters",
        "Errors",
        "Error wrapping"
      ]
    },
    {
      "title": "6. Context & Atomics",
      "topics": [
        "Context",
        "Goroutines",
        "Channels",
        "Select",
        "Mutexes",
        "Atomics"
      ]
    },
    {
      "title": "7. WaitGroups & modules",
      "topics": [
        "WaitGroups",
        "Worker pools",
        "Race detector",
        "Memory model",
        "Packages",
        "modules"
      ]
    },
    {
      "title": "8. Workspaces & HTTP",
      "topics": [
        "Workspaces",
        "go command",
        "Standard library",
        "Files",
        "JSON",
        "HTTP"
      ]
    },
    {
      "title": "9. TLS & Testing",
      "topics": [
        "TLS",
        "Networking",
        "SQL",
        "REST APIs",
        "WebSockets",
        "Testing"
      ]
    },
    {
      "title": "10. Benchmarks & Build tags",
      "topics": [
        "Benchmarks",
        "Fuzzing",
        "Profiling",
        "Race detection",
        "Cross compilation",
        "Build tags"
      ]
    },
    {
      "title": "11. CGO & Deployment",
      "topics": [
        "CGO",
        "Security",
        "govulncheck",
        "Deployment"
      ]
    }
  ]
};
