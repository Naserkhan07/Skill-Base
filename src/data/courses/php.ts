import type { CourseProfile } from "./types";

export const phpProfile: CourseProfile = {
  "label": "PHP",
  "icon": "🐘",
  "color": "#4f5d95",
  "overview": "Master modern PHP from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of PHP",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "PHP Demonstration",
      "language": "php",
      "code": "// PHP Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & PHP runtime",
      "topics": [
        "PHP runtime",
        "Syntax",
        "Variables",
        "Constants",
        "Types",
        "Type declarations"
      ]
    },
    {
      "title": "2. Type juggling & Iterables",
      "topics": [
        "Type juggling",
        "Operators",
        "Strings",
        "Arrays",
        "Associative arrays",
        "Iterables"
      ]
    },
    {
      "title": "3. Conditions & Scope",
      "topics": [
        "Conditions",
        "Loops",
        "Functions",
        "Closures",
        "Arrow functions",
        "Scope"
      ]
    },
    {
      "title": "4. Includes & Inheritance",
      "topics": [
        "Includes",
        "Namespaces",
        "Classes",
        "Objects",
        "Constructors",
        "Inheritance"
      ]
    },
    {
      "title": "5. Interfaces & Properties",
      "topics": [
        "Interfaces",
        "Traits",
        "Enums",
        "Abstract classes",
        "Anonymous classes",
        "Properties"
      ]
    },
    {
      "title": "6. Magic methods & Generators",
      "topics": [
        "Magic methods",
        "Attributes",
        "Reflection",
        "Exceptions",
        "Errors",
        "Generators"
      ]
    },
    {
      "title": "7. Fibers & Streams",
      "topics": [
        "Fibers",
        "References",
        "Serialization",
        "JSON",
        "Files",
        "Streams"
      ]
    },
    {
      "title": "8. Sessions & Composer",
      "topics": [
        "Sessions",
        "Cookies",
        "Forms",
        "HTTP",
        "CLI",
        "Composer"
      ]
    },
    {
      "title": "9. PSR standards & REST APIs",
      "topics": [
        "PSR standards",
        "PDO",
        "MySQL",
        "Security",
        "Authentication",
        "REST APIs"
      ]
    },
    {
      "title": "10. Testing & Performance",
      "topics": [
        "Testing",
        "Laravel",
        "Deployment",
        "Performance"
      ]
    }
  ]
};
