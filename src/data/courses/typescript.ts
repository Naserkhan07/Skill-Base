import type { CourseProfile } from "./types";

export const typescriptProfile: CourseProfile = {
  "label": "TypeScript",
  "icon": "📘",
  "color": "#3178c6",
  "overview": "Master modern TypeScript from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of TypeScript",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "TypeScript Demonstration",
      "language": "typescript",
      "code": "// TypeScript Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & TypeScript compiler",
      "topics": [
        "TypeScript compiler",
        "Configuration",
        "Primitive types",
        "Inference",
        "Annotations",
        "Literal types"
      ]
    },
    {
      "title": "2. Union types & Tuples",
      "topics": [
        "Union types",
        "Intersection types",
        "Type aliases",
        "Interfaces",
        "Enums",
        "Tuples"
      ]
    },
    {
      "title": "3. Arrays & Generic constraints",
      "topics": [
        "Arrays",
        "Functions",
        "Optional parameters",
        "Rest parameters",
        "Generics",
        "Generic constraints"
      ]
    },
    {
      "title": "4. Classes & Type guards",
      "topics": [
        "Classes",
        "Access modifiers",
        "Abstract classes",
        "Inheritance",
        "Type narrowing",
        "Type guards"
      ]
    },
    {
      "title": "5. Discriminated unions & Mapped types",
      "topics": [
        "Discriminated unions",
        "keyof",
        "typeof",
        "Indexed access",
        "Conditional types",
        "Mapped types"
      ]
    },
    {
      "title": "6. Template literal types & Modules",
      "topics": [
        "Template literal types",
        "Utility types",
        "infer",
        "Recursive types",
        "Declaration files",
        "Modules"
      ]
    },
    {
      "title": "7. Namespaces & unknown",
      "topics": [
        "Namespaces",
        "Module resolution",
        "tsconfig",
        "JavaScript interoperability",
        "any",
        "unknown"
      ]
    },
    {
      "title": "8. never & Node.js",
      "topics": [
        "never",
        "void",
        "Decorators",
        "Type-level programming",
        "Build tools",
        "Node.js"
      ]
    },
    {
      "title": "9. Browser & Testing",
      "topics": [
        "Browser",
        "React integration",
        "Testing"
      ]
    }
  ]
};
