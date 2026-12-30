import type { CourseProfile } from "./types";

export const csharpProfile: CourseProfile = {
  "label": "C#",
  "icon": "🟢",
  "color": "#239120",
  "overview": "Master modern C# from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of C#",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "C# Demonstration",
      "language": "csharp",
      "code": "// C# Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & .NET",
      "topics": [
        ".NET",
        "CLR",
        "Compilation",
        "Types",
        "Variables",
        "Constants"
      ]
    },
    {
      "title": "2. Nullable reference types & Loops",
      "topics": [
        "Nullable reference types",
        "Operators",
        "Expressions",
        "Pattern matching",
        "Conditions",
        "Loops"
      ]
    },
    {
      "title": "3. Methods & Lambdas",
      "topics": [
        "Methods",
        "Parameters",
        "Optional/named arguments",
        "Local functions",
        "Delegates",
        "Lambdas"
      ]
    },
    {
      "title": "4. Events & Abstract classes",
      "topics": [
        "Events",
        "Classes",
        "Structs",
        "Records",
        "Interfaces",
        "Abstract classes"
      ]
    },
    {
      "title": "5. Inheritance & Properties",
      "topics": [
        "Inheritance",
        "Polymorphism",
        "Generics",
        "Variance",
        "Indexers",
        "Properties"
      ]
    },
    {
      "title": "6. Constructors & Exceptions",
      "topics": [
        "Constructors",
        "Finalizers",
        "Extension methods",
        "Attributes",
        "Reflection",
        "Exceptions"
      ]
    },
    {
      "title": "7. Collections & await",
      "topics": [
        "Collections",
        "LINQ",
        "Iterators",
        "yield",
        "Async",
        "await"
      ]
    },
    {
      "title": "8. Tasks & Memory management",
      "topics": [
        "Tasks",
        "ValueTask",
        "Cancellation",
        "Parallel programming",
        "Channels",
        "Memory management"
      ]
    },
    {
      "title": "9. GC & Invoke",
      "topics": [
        "GC",
        "Span",
        "Memory",
        "Unsafe code",
        "P",
        "Invoke"
      ]
    },
    {
      "title": "10. Serialization & Dependency injection",
      "topics": [
        "Serialization",
        "JSON",
        "Files",
        "Networking",
        "HTTP",
        "Dependency injection"
      ]
    },
    {
      "title": "11. NuGet & Minimal APIs",
      "topics": [
        "NuGet",
        "MSBuild",
        "Testing",
        "ASP.NET Core",
        "EF Core",
        "Minimal APIs"
      ]
    },
    {
      "title": "12. Security & Native AOT",
      "topics": [
        "Security",
        "Performance",
        "Native AOT"
      ]
    }
  ]
};
