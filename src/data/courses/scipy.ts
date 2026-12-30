import type { CourseProfile } from "./types";

export const scipyProfile: CourseProfile = {
  "label": "SciPy",
  "icon": "🔬",
  "color": "#0054a6",
  "overview": "Master modern SciPy from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of SciPy",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "SciPy Demonstration",
      "language": "scipy",
      "code": "// SciPy Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & SciPy architecture",
      "topics": [
        "SciPy architecture",
        "NumPy integration",
        "Constants",
        "Special functions",
        "Linear algebra",
        "Matrix operations"
      ]
    },
    {
      "title": "2. Decompositions & Numerical integration",
      "topics": [
        "Decompositions",
        "Sparse matrices",
        "Optimization",
        "Root finding",
        "Least squares",
        "Numerical integration"
      ]
    },
    {
      "title": "3. ODE solving & Hypothesis testing",
      "topics": [
        "ODE solving",
        "Interpolation",
        "Extrapolation",
        "Statistics",
        "Probability distributions",
        "Hypothesis testing"
      ]
    },
    {
      "title": "4. Correlation & Spatial algorithms",
      "topics": [
        "Correlation",
        "Signal processing",
        "FFT",
        "Filtering",
        "Image processing",
        "Spatial algorithms"
      ]
    },
    {
      "title": "5. Distance calculations & Numerical methods",
      "topics": [
        "Distance calculations",
        "KD trees",
        "Clustering utilities",
        "Numerical methods"
      ]
    }
  ]
};
