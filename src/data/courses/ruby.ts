import type { CourseProfile } from "./types";

export const rubyProfile: CourseProfile = {
  "label": "Ruby",
  "icon": "💎",
  "color": "#cc342d",
  "overview": "Master modern Ruby from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Ruby",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Ruby Demonstration",
      "language": "ruby",
      "code": "// Ruby Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Ruby execution",
      "topics": [
        "Ruby execution",
        "Variables",
        "Constants",
        "Symbols",
        "Numbers",
        "Strings"
      ]
    },
    {
      "title": "2. Arrays & Conditions",
      "topics": [
        "Arrays",
        "Hashes",
        "Ranges",
        "Regex",
        "Operators",
        "Conditions"
      ]
    },
    {
      "title": "3. Loops & Procs",
      "topics": [
        "Loops",
        "Iterators",
        "Blocks",
        "Methods",
        "Keyword arguments",
        "Procs"
      ]
    },
    {
      "title": "4. Lambdas & Methods",
      "topics": [
        "Lambdas",
        "Closures",
        "Classes",
        "Objects",
        "Instance/class variables",
        "Methods"
      ]
    },
    {
      "title": "5. Accessors & Metaprogramming",
      "topics": [
        "Accessors",
        "Modules",
        "Mixins",
        "Inheritance",
        "Singleton classes",
        "Metaprogramming"
      ]
    },
    {
      "title": "6. method_missing & Ractors",
      "topics": [
        "method_missing",
        "Reflection",
        "Refinements",
        "Exceptions",
        "Fibers",
        "Ractors"
      ]
    },
    {
      "title": "7. Pattern matching & JSON",
      "topics": [
        "Pattern matching",
        "Enumerators",
        "Files",
        "IO",
        "Networking",
        "JSON"
      ]
    },
    {
      "title": "8. Gems & Database access",
      "topics": [
        "Gems",
        "Bundler",
        "Rake",
        "Testing",
        "Rails",
        "Database access"
      ]
    },
    {
      "title": "9. APIs & Performance",
      "topics": [
        "APIs",
        "Security",
        "Performance"
      ]
    }
  ]
};
