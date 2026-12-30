import type { CourseProfile } from "./types";

export const numpyProfile: CourseProfile = {
  "label": "NumPy",
  "icon": "🔢",
  "color": "#4dabcf",
  "overview": "Master modern NumPy from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of NumPy",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "NumPy Demonstration",
      "language": "numpy",
      "code": "// NumPy Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & ndarray",
      "topics": [
        "ndarray",
        "Shape",
        "Dimensions",
        "Dtype",
        "Memory layout",
        "Array creation"
      ]
    },
    {
      "title": "2. Indexing & Flattening",
      "topics": [
        "Indexing",
        "Slicing",
        "Boolean masking",
        "Fancy indexing",
        "Reshaping",
        "Flattening"
      ]
    },
    {
      "title": "3. Transpose & Universal functions",
      "topics": [
        "Transpose",
        "Concatenation",
        "Stacking",
        "Broadcasting",
        "Vectorization",
        "Universal functions"
      ]
    },
    {
      "title": "4. Aggregations & Linear algebra",
      "topics": [
        "Aggregations",
        "Mathematical functions",
        "Statistics",
        "Random generation",
        "Random distributions",
        "Linear algebra"
      ]
    },
    {
      "title": "5. Matrix multiplication & Polynomials",
      "topics": [
        "Matrix multiplication",
        "Decompositions",
        "Eigenvalues",
        "Solvers",
        "FFT",
        "Polynomials"
      ]
    },
    {
      "title": "6. Sorting & Datetime",
      "topics": [
        "Sorting",
        "Searching",
        "Set operations",
        "Structured arrays",
        "Masked arrays",
        "Datetime"
      ]
    },
    {
      "title": "7. File I/O & Performance",
      "topics": [
        "File I/O",
        "Memory mapping",
        "Interoperability",
        "Performance"
      ]
    }
  ]
};
