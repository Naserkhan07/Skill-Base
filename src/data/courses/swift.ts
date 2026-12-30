import type { CourseProfile } from "./types";

export const swiftProfile: CourseProfile = {
  "label": "Swift",
  "icon": "🕊️",
  "color": "#f05138",
  "overview": "Master modern Swift from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Swift",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Swift Demonstration",
      "language": "swift",
      "code": "// Swift Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Swift toolchain",
      "topics": [
        "Swift toolchain",
        "Variables",
        "constants",
        "Type inference",
        "Basic types",
        "Operators"
      ]
    },
    {
      "title": "2. Strings & Dictionaries",
      "topics": [
        "Strings",
        "Characters",
        "Collections",
        "Arrays",
        "Sets",
        "Dictionaries"
      ]
    },
    {
      "title": "3. Tuples & Associated values",
      "topics": [
        "Tuples",
        "Control flow",
        "Functions",
        "Closures",
        "Enumerations",
        "Associated values"
      ]
    },
    {
      "title": "4. Pattern matching & Initializers",
      "topics": [
        "Pattern matching",
        "Structures",
        "Classes",
        "Properties",
        "Methods",
        "Initializers"
      ]
    },
    {
      "title": "5. Deinitializers & Generics",
      "topics": [
        "Deinitializers",
        "Subscripts",
        "Inheritance",
        "Protocols",
        "Protocol extensions",
        "Generics"
      ]
    },
    {
      "title": "6. Opaque types & Result",
      "topics": [
        "Opaque types",
        "Existentials",
        "Extensions",
        "Access control",
        "Property wrappers",
        "Result"
      ]
    },
    {
      "title": "7. Error handling & Memory safety",
      "topics": [
        "Error handling",
        "Optionals",
        "Optional chaining",
        "Type casting",
        "Automatic Reference Counting",
        "Memory safety"
      ]
    },
    {
      "title": "8. Value/reference semantics & Actors",
      "topics": [
        "Value/reference semantics",
        "Concurrency",
        "Tasks",
        "Async",
        "await",
        "Actors"
      ]
    },
    {
      "title": "9. Structured concurrency & Testing",
      "topics": [
        "Structured concurrency",
        "Sendable",
        "Main actor",
        "Swift Package Manager",
        "Macros",
        "Testing"
      ]
    },
    {
      "title": "10. SwiftUI & App architecture",
      "topics": [
        "SwiftUI",
        "UIKit",
        "Networking",
        "Persistence",
        "App architecture"
      ]
    }
  ]
};
