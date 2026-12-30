import type { CourseProfile } from "./types";

export const xmlProfile: CourseProfile = {
  "label": "XML",
  "icon": "📄",
  "color": "#f89820",
  "overview": "Master modern XML from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of XML",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "XML Demonstration",
      "language": "xml",
      "code": "// XML Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & XML fundamentals",
      "topics": [
        "XML fundamentals",
        "Documents",
        "Elements",
        "Attributes",
        "Text",
        "Comments"
      ]
    },
    {
      "title": "2. CDATA & DTD",
      "topics": [
        "CDATA",
        "Entities",
        "Namespaces",
        "Well-formedness",
        "XML declaration",
        "DTD"
      ]
    },
    {
      "title": "3. XSD & DOM",
      "topics": [
        "XSD",
        "Validation",
        "XPath",
        "XSLT",
        "XQuery",
        "DOM"
      ]
    },
    {
      "title": "4. SAX & XML namespaces",
      "topics": [
        "SAX",
        "StAX",
        "XML parsing",
        "Serialization",
        "XML schemas",
        "XML namespaces"
      ]
    },
    {
      "title": "5. SOAP & XHTML",
      "topics": [
        "SOAP",
        "XML-RPC",
        "RSS",
        "Atom",
        "SVG",
        "XHTML"
      ]
    },
    {
      "title": "6. XML security & APIs",
      "topics": [
        "XML security",
        "XXE",
        "XML signatures",
        "XML encryption",
        "XML to JSON Conversion",
        "APIs"
      ]
    },
    {
      "title": "7. Configuration files",
      "topics": [
        "Configuration files"
      ]
    }
  ]
};
