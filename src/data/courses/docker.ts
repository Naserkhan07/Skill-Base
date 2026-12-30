import type { CourseProfile } from "./types";

export const dockerProfile: CourseProfile = {
  "label": "Docker",
  "icon": "🐳",
  "color": "#2496ed",
  "overview": "Master modern Docker from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Docker",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Docker Demonstration",
      "language": "docker",
      "code": "// Docker Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Containers",
      "topics": [
        "Containers",
        "Images",
        "Registries",
        "Docker Engine",
        "Docker CLI",
        "Dockerfile"
      ]
    },
    {
      "title": "2. Instructions & Image optimization",
      "topics": [
        "Instructions",
        "Layers",
        "Build cache",
        "Build contexts",
        "Multi-stage builds",
        "Image optimization"
      ]
    },
    {
      "title": "3. Volumes & Secrets",
      "topics": [
        "Volumes",
        "Bind mounts",
        "Networks",
        "Ports",
        "Environment variables",
        "Secrets"
      ]
    },
    {
      "title": "4. Container lifecycle & Service discovery",
      "topics": [
        "Container lifecycle",
        "Logs",
        "Health checks",
        "Resource limits",
        "Multi-container applications",
        "Service discovery"
      ]
    },
    {
      "title": "5. Compose networks & Docker Hub",
      "topics": [
        "Compose networks",
        "Compose volumes",
        "Development environments",
        "CI",
        "CD",
        "Docker Hub"
      ]
    },
    {
      "title": "6. Private registries & Kubernetes integration",
      "topics": [
        "Private registries",
        "Security",
        "Rootless containers",
        "Image scanning",
        "Production deployment",
        "Kubernetes integration"
      ]
    }
  ]
};
