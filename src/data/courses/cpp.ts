import type { CourseProfile } from "./types";

export const cppProfile: CourseProfile = {
  "label": "C++",
  "icon": "🔴",
  "color": "#00599c",
  "overview": "Master modern C++ from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of C++",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "C++ Demonstration",
      "language": "cpp",
      "code": "// C++ Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & C++ fundamentals",
      "topics": [
        "C++ fundamentals",
        "Compilation",
        "Preprocessor",
        "Namespaces",
        "Types",
        "Objects"
      ]
    },
    {
      "title": "2. References & Value categories",
      "topics": [
        "References",
        "Pointers",
        "const",
        "constexpr",
        "Expressions",
        "Value categories"
      ]
    },
    {
      "title": "3. Operators & Lambdas",
      "topics": [
        "Operators",
        "Initialization",
        "Control flow",
        "Functions",
        "Overloading",
        "Lambdas"
      ]
    },
    {
      "title": "4. Variadic templates & Inheritance",
      "topics": [
        "Variadic templates",
        "Classes",
        "Constructors",
        "Destructors",
        "RAII",
        "Inheritance"
      ]
    },
    {
      "title": "5. Virtual functions & Template specialization",
      "topics": [
        "Virtual functions",
        "Multiple inheritance",
        "Polymorphism",
        "Operator overloading",
        "Templates",
        "Template specialization"
      ]
    },
    {
      "title": "6. Concepts & decltype",
      "topics": [
        "Concepts",
        "requires",
        "Type traits",
        "Fold expressions",
        "auto",
        "decltype"
      ]
    },
    {
      "title": "7. Structured bindings & Smart pointers",
      "topics": [
        "Structured bindings",
        "Modules",
        "Coroutines",
        "Exceptions",
        "RTTI",
        "Smart pointers"
      ]
    },
    {
      "title": "8. Allocators & Ranges",
      "topics": [
        "Allocators",
        "Memory resources",
        "STL containers",
        "Iterators",
        "Algorithms",
        "Ranges"
      ]
    },
    {
      "title": "9. Strings & I",
      "topics": [
        "Strings",
        "Regex",
        "Filesystem",
        "Chrono",
        "Numerics",
        "I"
      ]
    },
    {
      "title": "10. O & Futures",
      "topics": [
        "O",
        "Random",
        "Threads",
        "Mutex",
        "Atomics",
        "Futures"
      ]
    },
    {
      "title": "11. Condition variables & CMake",
      "topics": [
        "Condition variables",
        "Parallel algorithms",
        "Memory model",
        "Undefined behavior",
        "Debugging",
        "CMake"
      ]
    },
    {
      "title": "12. Package management & Performance",
      "topics": [
        "Package management",
        "Testing",
        "Profiling",
        "ABI",
        "Interoperability",
        "Performance"
      ]
    }
  ]
};
