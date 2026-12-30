import type { CourseProfile } from "./types";

export const javaProfile: CourseProfile = {
  "label": "Java",
  "icon": "☕",
  "color": "#b07219",
  "overview": "Master modern Java 21 LTS / Java 25 from the Java Virtual Machine (JVM) internals and garbage collection to object-oriented architecture, Streams API, and Virtual Threads.",
  "goals": [
    "Understand the JVM architecture: Bytecode, ClassLoader, JIT Compiler, Stack, and Generational Heap",
    "Master Object-Oriented principles, modern Java Records, Sealed Classes, and Interfaces",
    "Write expressive, functional data pipelines using Lambdas and the Streams API",
    "Harness Java 21 Virtual Threads (Project Loom) for millions of concurrent tasks",
    "Build enterprise-grade, robust backend microservices with Maven/Gradle and JUnit 5"
  ],
  "examples": [
    {
      "title": "Java Demonstration",
      "language": "java",
      "code": "// Java Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & JDK",
      "topics": [
        "JDK",
        "JRE",
        "JVM",
        "Java installation",
        "Source structure",
        "Compilation"
      ]
    },
    {
      "title": "2. Bytecode & Literals",
      "topics": [
        "Bytecode",
        "JVM execution",
        "Variables",
        "Primitive types",
        "Reference types",
        "Literals"
      ]
    },
    {
      "title": "3. Type conversion & switch",
      "topics": [
        "Type conversion",
        "Operators",
        "Expressions",
        "Control flow",
        "if",
        "switch"
      ]
    },
    {
      "title": "4. Pattern matching & Methods",
      "topics": [
        "Pattern matching",
        "Loops",
        "Arrays",
        "Strings",
        "StringBuilder",
        "Methods"
      ]
    },
    {
      "title": "5. Overloading & Classes",
      "topics": [
        "Overloading",
        "Varargs",
        "Scope",
        "Packages",
        "Imports",
        "Classes"
      ]
    },
    {
      "title": "6. Objects & Access modifiers",
      "topics": [
        "Objects",
        "Constructors",
        "this",
        "static",
        "final",
        "Access modifiers"
      ]
    },
    {
      "title": "7. Encapsulation & Records",
      "topics": [
        "Encapsulation",
        "Inheritance",
        "Interfaces",
        "Abstract classes",
        "Polymorphism",
        "Records"
      ]
    },
    {
      "title": "8. Enums & Collections",
      "topics": [
        "Enums",
        "Nested classes",
        "Sealed classes",
        "Generics",
        "Type erasure",
        "Collections"
      ]
    },
    {
      "title": "9. List & Iterators",
      "topics": [
        "List",
        "Set",
        "Map",
        "Queue",
        "Deque",
        "Iterators"
      ]
    },
    {
      "title": "10. Comparable & Reflection",
      "topics": [
        "Comparable",
        "Comparator",
        "Exceptions",
        "Assertions",
        "Annotations",
        "Reflection"
      ]
    },
    {
      "title": "11. Modules & Optional",
      "topics": [
        "Modules",
        "Lambdas",
        "Functional interfaces",
        "Method references",
        "Streams",
        "Optional"
      ]
    },
    {
      "title": "12. Date API & NIO",
      "topics": [
        "Date API",
        "Time API",
        "Regex",
        "I",
        "O",
        "NIO"
      ]
    },
    {
      "title": "13. Files & SQL",
      "topics": [
        "Files",
        "Serialization",
        "Networking",
        "HTTP client",
        "JDBC",
        "SQL"
      ]
    },
    {
      "title": "14. Threads & Concurrent collections",
      "topics": [
        "Threads",
        "Executors",
        "Synchronization",
        "Locks",
        "Atomics",
        "Concurrent collections"
      ]
    },
    {
      "title": "15. Virtual threads & Class loading",
      "topics": [
        "Virtual threads",
        "JVM memory",
        "Stack",
        "heap",
        "Garbage collection",
        "Class loading"
      ]
    },
    {
      "title": "16. JARs & Debugging",
      "topics": [
        "JARs",
        "Maven",
        "Gradle",
        "Testing",
        "JUnit",
        "Debugging"
      ]
    },
    {
      "title": "17. Profiling & Performance",
      "topics": [
        "Profiling",
        "Security",
        "JNI",
        "Native interop",
        "Performance"
      ]
    }
  ]
};
