import type { CourseProfile } from "./types";

export const rustProfile: CourseProfile = {
  "label": "Rust",
  "icon": "🦀",
  "color": "#dea584",
  "overview": "Master modern Rust from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Rust",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Rust Demonstration",
      "language": "rust",
      "code": "// Rust Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Toolchain",
      "topics": [
        "Toolchain",
        "Cargo",
        "Variables",
        "Mutability",
        "Types",
        "Scalar types"
      ]
    },
    {
      "title": "2. Compound types & Pattern matching",
      "topics": [
        "Compound types",
        "Functions",
        "Expressions",
        "Conditions",
        "Loops",
        "Pattern matching"
      ]
    },
    {
      "title": "3. Ownership & Strings",
      "topics": [
        "Ownership",
        "Borrowing",
        "References",
        "Lifetimes",
        "Slices",
        "Strings"
      ]
    },
    {
      "title": "4. Structs & Traits",
      "topics": [
        "Structs",
        "Enums",
        "Option",
        "Result",
        "Error handling",
        "Traits"
      ]
    },
    {
      "title": "5. Trait bounds & Collections",
      "topics": [
        "Trait bounds",
        "Generics",
        "Associated types",
        "Lifetimes in traits",
        "Trait objects",
        "Collections"
      ]
    },
    {
      "title": "6. Iterators & Arc",
      "topics": [
        "Iterators",
        "Closures",
        "Smart pointers",
        "Box",
        "Rc",
        "Arc"
      ]
    },
    {
      "title": "7. RefCell & Macros",
      "topics": [
        "RefCell",
        "Interior mutability",
        "Modules",
        "Crates",
        "Workspaces",
        "Macros"
      ]
    },
    {
      "title": "8. Declarative macros & Threads",
      "topics": [
        "Declarative macros",
        "Procedural macros",
        "Async",
        "Futures",
        "Tokio ecosystem",
        "Threads"
      ]
    },
    {
      "title": "9. Channels & Unsafe Rust",
      "topics": [
        "Channels",
        "Shared state",
        "Atomics",
        "Send",
        "Sync",
        "Unsafe Rust"
      ]
    },
    {
      "title": "10. FFI & Formatting",
      "topics": [
        "FFI",
        "Testing",
        "Benchmarking",
        "Documentation",
        "Clippy",
        "Formatting"
      ]
    },
    {
      "title": "11. Profiling & WebAssembly",
      "topics": [
        "Profiling",
        "Embedded Rust",
        "WebAssembly"
      ]
    }
  ]
};
