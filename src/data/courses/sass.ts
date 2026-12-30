import type { CourseProfile } from "./types";

export const sassProfile: CourseProfile = {
  "label": "Sass / SCSS",
  "icon": "💅",
  "color": "#cf649a",
  "overview": "Master modern Sass / SCSS from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Sass / SCSS",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Sass / SCSS Demonstration",
      "language": "sass",
      "code": "// Sass / SCSS Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Sass architecture",
      "topics": [
        "Sass architecture",
        "SCSS syntax",
        "Variables",
        "Scope",
        "Nesting",
        "Parent selector"
      ]
    },
    {
      "title": "2. Partials & Arguments",
      "topics": [
        "Partials",
        "Modules",
        "@use",
        "@forward",
        "Mixins",
        "Arguments"
      ]
    },
    {
      "title": "3. Functions & String functions",
      "topics": [
        "Functions",
        "Built-in functions",
        "Lists",
        "Maps",
        "Color manipulation",
        "String functions"
      ]
    },
    {
      "title": "4. Number functions & @if",
      "topics": [
        "Number functions",
        "Meta functions",
        "Interpolation",
        "Operators",
        "Flow control",
        "@if"
      ]
    },
    {
      "title": "5. @each & CSS custom properties",
      "topics": [
        "@each",
        "@for",
        "@while",
        "@extend",
        "Placeholder selectors",
        "CSS custom properties"
      ]
    },
    {
      "title": "6. Debugging & Design systems",
      "topics": [
        "Debugging",
        "Compilation",
        "Source maps",
        "Architecture",
        "BEM",
        "Design systems"
      ]
    },
    {
      "title": "7. Theming & Performance",
      "topics": [
        "Theming",
        "Framework integration",
        "Build tools",
        "Performance"
      ]
    }
  ]
};
