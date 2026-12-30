import type { CourseProfile } from "./types";

export const cProfile: CourseProfile = {
  "label": "C Programming",
  "icon": "🔵",
  "color": "#a8b9cc",
  "overview": "Master modern C Programming from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of C Programming",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "C Programming Demonstration",
      "language": "c",
      "code": "// C Programming Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Compilation",
      "topics": [
        "Compilation",
        "Preprocessing",
        "Linking",
        "Source files (.c)",
        "Header files (.h)",
        "Tokens"
      ]
    },
    {
      "title": "2. Keywords & Character types",
      "topics": [
        "Keywords",
        "Identifiers",
        "Types",
        "Integer types",
        "Floating types",
        "Character types"
      ]
    },
    {
      "title": "3. void & Operators",
      "topics": [
        "void",
        "Constants",
        "Variables",
        "Storage classes",
        "Expressions",
        "Operators"
      ]
    },
    {
      "title": "4. Conversions & Arrays",
      "topics": [
        "Conversions",
        "Control flow",
        "Functions",
        "Scope",
        "Lifetime",
        "Arrays"
      ]
    },
    {
      "title": "5. Multidimensional arrays & Structures",
      "topics": [
        "Multidimensional arrays",
        "Strings",
        "Pointers",
        "Pointer arithmetic",
        "Function pointers",
        "Structures"
      ]
    },
    {
      "title": "6. Unions & malloc",
      "topics": [
        "Unions",
        "Enumerations",
        "Bit-fields",
        "typedef",
        "Dynamic memory",
        "malloc"
      ]
    },
    {
      "title": "7. calloc & Heap",
      "topics": [
        "calloc",
        "realloc",
        "free",
        "Memory layout",
        "Stack",
        "Heap"
      ]
    },
    {
      "title": "8. Static storage & Headers",
      "topics": [
        "Static storage",
        "Preprocessor",
        "Macros",
        "Conditional compilation",
        "Variadic functions",
        "Headers"
      ]
    },
    {
      "title": "9. Translation units & Undefined behavior",
      "topics": [
        "Translation units",
        "Linkage",
        "const",
        "volatile",
        "restrict",
        "Undefined behavior"
      ]
    },
    {
      "title": "10. Implementation-defined behavior & Time",
      "topics": [
        "Implementation-defined behavior",
        "File I/O",
        "Standard library",
        "Error handling",
        "errno",
        "Time"
      ]
    },
    {
      "title": "11. Locale & Processes",
      "topics": [
        "Locale",
        "Regex/POSIX APIs",
        "Threads",
        "Atomics",
        "Signals",
        "Processes"
      ]
    },
    {
      "title": "12. IPC & CMake",
      "topics": [
        "IPC",
        "Sockets",
        "Debugging",
        "GDB",
        "Make",
        "CMake"
      ]
    },
    {
      "title": "13. Static Libraries & Optimization",
      "topics": [
        "Static Libraries",
        "Dynamic Libraries",
        "ABI",
        "FFI",
        "Embedded C",
        "Optimization"
      ]
    }
  ]
};
