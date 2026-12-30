import type { CourseProfile } from "./types";

export const bashProfile: CourseProfile = {
  "label": "Bash Scripting",
  "icon": "🐚",
  "color": "#4eaa25",
  "overview": "Master modern Bash Scripting from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Bash Scripting",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Bash Scripting Demonstration",
      "language": "bash",
      "code": "// Bash Scripting Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Shell basics",
      "topics": [
        "Shell basics",
        "Terminal",
        "Commands",
        "PATH",
        "Files",
        "Directories"
      ]
    },
    {
      "title": "2. Permissions & Expansion",
      "topics": [
        "Permissions",
        "Ownership",
        "Variables",
        "Environment variables",
        "Quoting",
        "Expansion"
      ]
    },
    {
      "title": "3. Command substitution & Conditions",
      "topics": [
        "Command substitution",
        "Globbing",
        "Arrays",
        "Associative arrays",
        "Strings",
        "Conditions"
      ]
    },
    {
      "title": "4. test & Arguments",
      "topics": [
        "test",
        "[[ ]]",
        "case",
        "Loops",
        "Functions",
        "Arguments"
      ]
    },
    {
      "title": "5. $@ & Pipes",
      "topics": [
        "$@",
        "$*",
        "Exit codes",
        "set",
        "trap",
        "Pipes"
      ]
    },
    {
      "title": "6. Redirection & Signals",
      "topics": [
        "Redirection",
        "Here documents",
        "Process substitution",
        "Command substitution",
        "Jobs",
        "Signals"
      ]
    },
    {
      "title": "7. Background processes & find",
      "topics": [
        "Background processes",
        "Process management",
        "grep",
        "sed",
        "awk",
        "find"
      ]
    },
    {
      "title": "8. xargs & tee",
      "topics": [
        "xargs",
        "sort",
        "uniq",
        "cut",
        "tr",
        "tee"
      ]
    },
    {
      "title": "9. curl & Shellcheck",
      "topics": [
        "curl",
        "ssh",
        "scp",
        "Cron",
        "Automation",
        "Shellcheck"
      ]
    },
    {
      "title": "10. Debugging & Security",
      "topics": [
        "Debugging",
        "Security"
      ]
    }
  ]
};
