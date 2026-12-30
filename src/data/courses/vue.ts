import type { CourseProfile } from "./types";

export const vueProfile: CourseProfile = {
  "label": "Vue.js",
  "icon": "💚",
  "color": "#42b883",
  "overview": "Master modern Vue.js from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Vue.js",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Vue.js Demonstration",
      "language": "vue",
      "code": "// Vue.js Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Vue fundamentals",
      "topics": [
        "Vue fundamentals",
        "Templates",
        "Components",
        "Props",
        "Emits",
        "Events"
      ]
    },
    {
      "title": "2. Slots & ref",
      "topics": [
        "Slots",
        "Conditional rendering",
        "Lists",
        "Forms",
        "Reactivity",
        "ref"
      ]
    },
    {
      "title": "3. reactive & Composition API",
      "topics": [
        "reactive",
        "computed",
        "watch",
        "watchEffect",
        "Lifecycle",
        "Composition API"
      ]
    },
    {
      "title": "4. Options API & Transitions",
      "topics": [
        "Options API",
        "Composables",
        "Provide",
        "inject",
        "Directives",
        "Transitions"
      ]
    },
    {
      "title": "5. Animations & Pinia",
      "topics": [
        "Animations",
        "Async components",
        "Teleport",
        "Suspense",
        "Routing",
        "Pinia"
      ]
    },
    {
      "title": "6. State management & TypeScript",
      "topics": [
        "State management",
        "API calls",
        "SSR",
        "Nuxt",
        "Testing",
        "TypeScript"
      ]
    },
    {
      "title": "7. Performance & Deployment",
      "topics": [
        "Performance",
        "Accessibility",
        "Deployment"
      ]
    }
  ]
};
