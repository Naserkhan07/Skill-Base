import type { CourseProfile } from "./types";

export const pandasProfile: CourseProfile = {
  "label": "Pandas",
  "icon": "🐼",
  "color": "#150458",
  "overview": "Master modern Pandas from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Pandas",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Pandas Demonstration",
      "language": "pandas",
      "code": "// Pandas Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Series",
      "topics": [
        "Series",
        "DataFrame",
        "Index",
        "MultiIndex",
        "Data types",
        "Nullable types"
      ]
    },
    {
      "title": "2. Creating data & SQL",
      "topics": [
        "Creating data",
        "Reading files",
        "CSV",
        "JSON",
        "Excel",
        "SQL"
      ]
    },
    {
      "title": "3. Parquet & Indexing",
      "topics": [
        "Parquet",
        "ORC",
        "HDF5",
        "Arrow",
        "Selection",
        "Indexing"
      ]
    },
    {
      "title": "4. Boolean filtering & String operations",
      "topics": [
        "Boolean filtering",
        "Assignment",
        "Missing data",
        "Duplicates",
        "Type conversion",
        "String operations"
      ]
    },
    {
      "title": "5. Datetime & Transform",
      "topics": [
        "Datetime",
        "Categoricals",
        "Sorting",
        "GroupBy",
        "Aggregation",
        "Transform"
      ]
    },
    {
      "title": "6. Apply & Pivot",
      "topics": [
        "Apply",
        "Merge",
        "Join",
        "Concatenate",
        "Reshape",
        "Pivot"
      ]
    },
    {
      "title": "7. Melt & Resampling",
      "topics": [
        "Melt",
        "Stack",
        "unstack",
        "Window operations",
        "Time series",
        "Resampling"
      ]
    },
    {
      "title": "8. Plotting & Interoperability",
      "topics": [
        "Plotting",
        "Performance",
        "Chunking",
        "Scaling",
        "Sparse data",
        "Interoperability"
      ]
    },
    {
      "title": "9. Data cleaning & Exporting",
      "topics": [
        "Data cleaning",
        "Exporting"
      ]
    }
  ]
};
