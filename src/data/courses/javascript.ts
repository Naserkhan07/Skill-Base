import type { CourseProfile } from "./types";

export const javascriptProfile: CourseProfile = {
  "label": "JavaScript",
  "icon": "🟨",
  "color": "#f7df1e",
  "overview": "Master modern JavaScript from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of JavaScript",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "JavaScript Demonstration",
      "language": "javascript",
      "code": "// JavaScript Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & ECMAScript",
      "topics": [
        "ECMAScript",
        "Syntax",
        "Variables",
        "var",
        "let",
        "const"
      ]
    },
    {
      "title": "2. Primitive types & Operators",
      "topics": [
        "Primitive types",
        "Objects",
        "Symbols",
        "BigInt",
        "Type coercion",
        "Operators"
      ]
    },
    {
      "title": "3. Expressions & Parameters",
      "topics": [
        "Expressions",
        "Control flow",
        "Loops",
        "Functions",
        "Arrow functions",
        "Parameters"
      ]
    },
    {
      "title": "4. Rest & Hoisting",
      "topics": [
        "Rest",
        "spread",
        "Destructuring",
        "Scope",
        "Closures",
        "Hoisting"
      ]
    },
    {
      "title": "5. Execution contexts & Inheritance",
      "topics": [
        "Execution contexts",
        "this",
        "Prototypes",
        "Prototype chain",
        "Classes",
        "Inheritance"
      ]
    },
    {
      "title": "6. Private fields & Async",
      "topics": [
        "Private fields",
        "Modules",
        "Iterators",
        "Generators",
        "Promises",
        "Async"
      ]
    },
    {
      "title": "7. await & WeakSet",
      "topics": [
        "await",
        "Error handling",
        "Map",
        "Set",
        "WeakMap",
        "WeakSet"
      ]
    },
    {
      "title": "8. Typed arrays & Intl",
      "topics": [
        "Typed arrays",
        "ArrayBuffer",
        "DataView",
        "Regex",
        "Dates",
        "Intl"
      ]
    },
    {
      "title": "9. JSON & DOM",
      "topics": [
        "JSON",
        "Symbols",
        "Proxy",
        "Reflect",
        "Metaprogramming",
        "DOM"
      ]
    },
    {
      "title": "10. Events & Web Workers",
      "topics": [
        "Events",
        "Event loop",
        "Fetch",
        "Streams",
        "WebSockets",
        "Web Workers"
      ]
    },
    {
      "title": "11. Service Workers & Web APIs",
      "topics": [
        "Service Workers",
        "IndexedDB",
        "Storage",
        "Notifications",
        "Clipboard",
        "Web APIs"
      ]
    },
    {
      "title": "12. Security & Modules/build tools",
      "topics": [
        "Security",
        "Performance",
        "Testing",
        "npm",
        "Modules/build tools"
      ]
    }
  ]
};
