import type { CourseProfile } from "./types";

export const solidityProfile: CourseProfile = {
  "label": "Solidity",
  "icon": "⛓️",
  "color": "#363636",
  "overview": "Master modern Solidity from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of Solidity",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "Solidity Demonstration",
      "language": "solidity",
      "code": "// Solidity Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Blockchain fundamentals",
      "topics": [
        "Blockchain fundamentals",
        "Ethereum",
        "EVM",
        "Accounts",
        "Transactions",
        "Gas"
      ]
    },
    {
      "title": "2. ABI & Mappings",
      "topics": [
        "ABI",
        "Solidity syntax",
        "Variables",
        "Types",
        "Arrays",
        "Mappings"
      ]
    },
    {
      "title": "3. Structs & Errors",
      "topics": [
        "Structs",
        "Enums",
        "Functions",
        "Modifiers",
        "Events",
        "Errors"
      ]
    },
    {
      "title": "4. Custom errors & Libraries",
      "topics": [
        "Custom errors",
        "Contracts",
        "Constructors",
        "Inheritance",
        "Interfaces",
        "Libraries"
      ]
    },
    {
      "title": "5. Abstract contracts & Visibility",
      "topics": [
        "Abstract contracts",
        "Storage",
        "Memory",
        "Calldata",
        "Transient storage",
        "Visibility"
      ]
    },
    {
      "title": "6. Mutability & logs",
      "topics": [
        "Mutability",
        "Payable",
        "Receive",
        "fallback",
        "Events",
        "logs"
      ]
    },
    {
      "title": "7. ABI encoding & ERC-20",
      "topics": [
        "ABI encoding",
        "Low-level calls",
        "Delegatecall",
        "Create",
        "Create2",
        "ERC-20"
      ]
    },
    {
      "title": "8. ERC-721 & Oracles",
      "topics": [
        "ERC-721",
        "ERC-1155",
        "Access control",
        "Upgradeable contracts",
        "Proxy patterns",
        "Oracles"
      ]
    },
    {
      "title": "9. Testing & Gas optimization",
      "topics": [
        "Testing",
        "Foundry",
        "Hardhat",
        "Deployment",
        "Verification",
        "Gas optimization"
      ]
    },
    {
      "title": "10. Reentrancy & MEV",
      "topics": [
        "Reentrancy",
        "Integer issues",
        "Access-control vulnerabilities",
        "Oracle manipulation",
        "Front-running",
        "MEV"
      ]
    },
    {
      "title": "11. Smart contract security",
      "topics": [
        "Smart contract security"
      ]
    }
  ]
};
