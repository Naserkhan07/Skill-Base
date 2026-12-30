import type { CourseProfile } from "./types";

export const kubernetesProfile: CourseProfile = {
  "label": "Kubernetes",
  "icon": "☸️",
  "color": "#326ce5",
  "overview": "Master modern Kubernetes from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Kubernetes",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Kubernetes Demonstration",
      "language": "kubernetes",
      "code": "// Kubernetes Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Kubernetes architecture",
      "topics": [
        "Kubernetes architecture",
        "Control plane",
        "API server",
        "etcd",
        "Scheduler",
        "Controllers"
      ]
    },
    {
      "title": "2. Nodes & Deployments",
      "topics": [
        "Nodes",
        "kubelet",
        "kubectl",
        "Pods",
        "Containers",
        "Deployments"
      ]
    },
    {
      "title": "3. ReplicaSets & Services",
      "topics": [
        "ReplicaSets",
        "StatefulSets",
        "DaemonSets",
        "Jobs",
        "CronJobs",
        "Services"
      ]
    },
    {
      "title": "4. ClusterIP & DNS",
      "topics": [
        "ClusterIP",
        "NodePort",
        "LoadBalancer",
        "Ingress",
        "Gateway API",
        "DNS"
      ]
    },
    {
      "title": "5. Networking & PersistentVolumes",
      "topics": [
        "Networking",
        "Network policies",
        "ConfigMaps",
        "Secrets",
        "Volumes",
        "PersistentVolumes"
      ]
    },
    {
      "title": "6. PersistentVolumeClaims & Annotations",
      "topics": [
        "PersistentVolumeClaims",
        "Storage classes",
        "Namespaces",
        "Labels",
        "Selectors",
        "Annotations"
      ]
    },
    {
      "title": "7. Resource requests & Tolerations",
      "topics": [
        "Resource requests",
        "Limits",
        "QoS",
        "Scheduling",
        "Taints",
        "Tolerations"
      ]
    },
    {
      "title": "8. Affinity & RBAC",
      "topics": [
        "Affinity",
        "Autoscaling",
        "HPA",
        "VPA",
        "Probes",
        "RBAC"
      ]
    },
    {
      "title": "9. Service accounts & Operators",
      "topics": [
        "Service accounts",
        "Pod security",
        "Admission",
        "Policies",
        "Helm",
        "Operators"
      ]
    },
    {
      "title": "10. CRDs & Upgrades",
      "topics": [
        "CRDs",
        "Cluster administration",
        "Monitoring",
        "Logging",
        "Troubleshooting",
        "Upgrades"
      ]
    },
    {
      "title": "11. Backup & Multi-cluster",
      "topics": [
        "Backup",
        "High availability",
        "Security",
        "Multi-cluster"
      ]
    }
  ]
};
