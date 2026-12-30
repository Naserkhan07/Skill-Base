import type { CourseProfile } from "./types";

export const awsProfile: CourseProfile = {
  "label": "AWS Cloud",
  "icon": "☁️",
  "color": "#ff9900",
  "overview": "Master modern AWS Cloud from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of AWS Cloud",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "AWS Cloud Demonstration",
      "language": "aws",
      "code": "// AWS Cloud Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Cloud foundations",
      "topics": [
        "Cloud foundations",
        "Cloud computing",
        "Regions",
        "Availability Zones",
        "Edge locations",
        "Shared responsibility"
      ]
    },
    {
      "title": "2. AWS accounts & security",
      "topics": [
        "AWS accounts",
        "Organizations",
        "Billing",
        "Pricing",
        "Identity",
        "security"
      ]
    },
    {
      "title": "3. IAM & STS",
      "topics": [
        "IAM",
        "Users",
        "Groups",
        "Roles",
        "Policies",
        "STS"
      ]
    },
    {
      "title": "4. Organizations & GuardDuty",
      "topics": [
        "Organizations",
        "SCPs",
        "KMS",
        "Secrets Manager",
        "Certificate Manager",
        "GuardDuty"
      ]
    },
    {
      "title": "5. WAF & AMIs",
      "topics": [
        "WAF",
        "Shield",
        "Security Hub",
        "Compute",
        "EC2",
        "AMIs"
      ]
    },
    {
      "title": "6. Instance types & EKS",
      "topics": [
        "Instance types",
        "EBS",
        "Auto Scaling",
        "Lambda",
        "ECS",
        "EKS"
      ]
    },
    {
      "title": "7. Fargate & Storage classes",
      "topics": [
        "Fargate",
        "Batch",
        "Elastic Beanstalk",
        "Storage",
        "S3",
        "Storage classes"
      ]
    },
    {
      "title": "8. Lifecycle & Backup",
      "topics": [
        "Lifecycle",
        "Versioning",
        "Replication",
        "EFS",
        "FSx",
        "Backup"
      ]
    },
    {
      "title": "9. Networking & NAT",
      "topics": [
        "Networking",
        "VPC",
        "Subnets",
        "Route tables",
        "Internet Gateway",
        "NAT"
      ]
    },
    {
      "title": "10. Security groups & VPN",
      "topics": [
        "Security groups",
        "NACL",
        "Load balancers",
        "Route 53",
        "CloudFront",
        "VPN"
      ]
    },
    {
      "title": "11. Direct Connect & DynamoDB",
      "topics": [
        "Direct Connect",
        "Transit Gateway",
        "Databases",
        "RDS",
        "Aurora",
        "DynamoDB"
      ]
    },
    {
      "title": "12. ElastiCache & SNS",
      "topics": [
        "ElastiCache",
        "Redshift",
        "OpenSearch",
        "Integration",
        "SQS",
        "SNS"
      ]
    },
    {
      "title": "13. EventBridge & DevOps",
      "topics": [
        "EventBridge",
        "Step Functions",
        "API Gateway",
        "AppSync",
        "Kinesis",
        "DevOps"
      ]
    },
    {
      "title": "14. CloudFormation & CodeArtifact",
      "topics": [
        "CloudFormation",
        "CDK",
        "CodeBuild",
        "CodeDeploy",
        "CodePipeline",
        "CodeArtifact"
      ]
    },
    {
      "title": "15. ECR & Logs",
      "topics": [
        "ECR",
        "Observability",
        "CloudWatch",
        "CloudTrail",
        "X-Ray",
        "Logs"
      ]
    },
    {
      "title": "16. Metrics & Multi-account architecture",
      "topics": [
        "Metrics",
        "Alarms",
        "Advanced",
        "Serverless",
        "Microservices",
        "Multi-account architecture"
      ]
    },
    {
      "title": "17. Landing zones & Performance",
      "topics": [
        "Landing zones",
        "Disaster recovery",
        "High availability",
        "Multi-region",
        "Cost optimization",
        "Performance"
      ]
    },
    {
      "title": "18. Security & Well-Architected architecture",
      "topics": [
        "Security",
        "Governance",
        "Sustainability",
        "Well-Architected architecture"
      ]
    }
  ]
};
