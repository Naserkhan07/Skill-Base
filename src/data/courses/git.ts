import type { CourseProfile } from "./types";

export const gitProfile: CourseProfile = {
  "label": "Git",
  "icon": "🌱",
  "color": "#f05032",
  "overview": "Master modern Git from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Git",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Git Demonstration",
      "language": "git",
      "code": "// Git Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Version control concepts",
      "topics": [
        "Version control concepts",
        "Repository",
        "Working tree",
        "Index",
        "staging",
        "Commits"
      ]
    },
    {
      "title": "2. Status & HEAD",
      "topics": [
        "Status",
        "Diff",
        "Log",
        "Branches",
        "Tags",
        "HEAD"
      ]
    },
    {
      "title": "3. Remote repositories & Merge",
      "topics": [
        "Remote repositories",
        "Fetch",
        "Pull",
        "Push",
        "Clone",
        "Merge"
      ]
    },
    {
      "title": "4. Rebase & Stash",
      "topics": [
        "Rebase",
        "Cherry-pick",
        "Revert",
        "Reset",
        "Restore",
        "Stash"
      ]
    },
    {
      "title": "5. Reflog & Hooks",
      "topics": [
        "Reflog",
        "Bisect",
        "Blame",
        "Submodules",
        "Worktrees",
        "Hooks"
      ]
    },
    {
      "title": "6. Signing & LFS",
      "topics": [
        "Signing",
        "GPG",
        "SSH",
        ".gitignore",
        "Attributes",
        "LFS"
      ]
    },
    {
      "title": "7. Internals & Packfiles",
      "topics": [
        "Internals",
        "Objects",
        "Trees",
        "Blobs",
        "Refs",
        "Packfiles"
      ]
    },
    {
      "title": "8. GitHub workflow & Release",
      "topics": [
        "GitHub workflow",
        "Pull requests",
        "Code review",
        "CI",
        "CD",
        "Release"
      ]
    },
    {
      "title": "9. versioning",
      "topics": [
        "versioning"
      ]
    }
  ]
};
