import type { CourseProfile } from "./types";

export const dartProfile: CourseProfile = {
  "label": "Dart",
  "icon": "🎯",
  "color": "#0175c2",
  "overview": "Master modern Dart from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Dart",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Dart Demonstration",
      "language": "dart",
      "code": "// Dart Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Dart SDK",
      "topics": [
        "Dart SDK",
        "Variables",
        "final",
        "const",
        "Types",
        "Type inference"
      ]
    },
    {
      "title": "2. Null safety & Sets",
      "topics": [
        "Null safety",
        "Operators",
        "Strings",
        "Collections",
        "Lists",
        "Sets"
      ]
    },
    {
      "title": "3. Maps & Named parameters",
      "topics": [
        "Maps",
        "Records",
        "Patterns",
        "Control flow",
        "Functions",
        "Named parameters"
      ]
    },
    {
      "title": "4. Optional parameters & Abstract classes",
      "topics": [
        "Optional parameters",
        "Closures",
        "Classes",
        "Constructors",
        "Factory constructors",
        "Abstract classes"
      ]
    },
    {
      "title": "5. Interfaces & Typedefs",
      "topics": [
        "Interfaces",
        "Mixins",
        "Extensions",
        "Enums",
        "Generics",
        "Typedefs"
      ]
    },
    {
      "title": "6. Metadata & Async",
      "topics": [
        "Metadata",
        "Libraries",
        "Packages",
        "Exceptions",
        "Futures",
        "Async"
      ]
    },
    {
      "title": "7. await & FFI",
      "topics": [
        "await",
        "Streams",
        "Isolates",
        "Concurrency",
        "Zones",
        "FFI"
      ]
    },
    {
      "title": "8. JSON & Flutter integration",
      "topics": [
        "JSON",
        "File I/O",
        "HTTP",
        "Testing",
        "CLI",
        "Flutter integration"
      ]
    }
  ]
};
