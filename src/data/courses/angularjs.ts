import type { CourseProfile } from "./types";

export const angularjsProfile: CourseProfile = {
  "label": "AngularJS",
  "icon": "🅰️",
  "color": "#e23237",
  "overview": "Master modern AngularJS from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of AngularJS",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "AngularJS Demonstration",
      "language": "angularjs",
      "code": "// AngularJS Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Architecture",
      "topics": [
        "Architecture",
        "Modules",
        "Controllers",
        "Scope",
        "Expressions",
        "Templates"
      ]
    },
    {
      "title": "2. Directives & Factories",
      "topics": [
        "Directives",
        "Components",
        "Services",
        "Dependency injection",
        "Providers",
        "Factories"
      ]
    },
    {
      "title": "3. Filters & Promises",
      "topics": [
        "Filters",
        "Forms",
        "Validation",
        "Routing",
        "$http",
        "Promises"
      ]
    },
    {
      "title": "4. $q & Custom services",
      "topics": [
        "$q",
        "Digest cycle",
        "Watchers",
        "Events",
        "Custom directives",
        "Custom services"
      ]
    },
    {
      "title": "5. Testing & AngularJS → Angular",
      "topics": [
        "Testing",
        "Security",
        "Performance",
        "Migration",
        "AngularJS → Angular"
      ]
    }
  ]
};
