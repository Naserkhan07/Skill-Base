import type { CourseProfile } from "./types";

export const introHtmlCssProfile: CourseProfile = {
  "label": "Web Foundations (HTML & CSS)",
  "icon": "🌐",
  "color": "#f97316",
  "overview": "Master Web Foundations: The fundamental building blocks of the World Wide Web. Learn how browsers work, HTTP/HTTPS, semantic HTML5 structure, responsive CSS styling, and developer tools.",
  "goals": [
    "Understand the Web Platform: Client-server architecture, HTTP requests, DNS, and browser rendering",
    "Build well-structured HTML5 documents with semantic layout elements and accessible links/images",
    "Style web pages with CSS: Selectors, fonts, colors, spacing, borders, and backgrounds",
    "Master the CSS Box Model (margin, border, padding, content) and prevent layout overflow bugs",
    "Build responsive mobile-friendly layouts using Flexbox and CSS media queries"
  ],
  "examples": [
    {
      "title": "Semantic HTML5 Card Layout with External CSS",
      "language": "html",
      "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Developer Profile</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <main class=\"page-container\">\n    <article class=\"profile-card\">\n      <img src=\"avatar.jpg\" alt=\"Profile photo of Naveed\" class=\"avatar\">\n      <header>\n        <h2>Naveed</h2>\n        <p class=\"role\">Software Engineer & Cloud Architect</p>\n      </header>\n      <p class=\"bio\">Building accessible, high-performance web applications and distributed systems.</p>\n      <a href=\"/contact\" class=\"btn-primary\">Connect</a>\n    </article>\n  </main>\n</body>\n</html>"
    },
    {
      "title": "Responsive Flexbox Card Styling in CSS",
      "language": "css",
      "code": "/* CSS Reset & Variables */\n* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nbody {\n  font-family: system-ui, -apple-system, sans-serif;\n  background-color: #f8fafc;\n  color: #1e293b;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n  padding: 1rem;\n}\n\n.profile-card {\n  background: white;\n  padding: 2rem;\n  border-radius: 12px;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);\n  max-width: 24rem;\n  text-align: center;\n}"
    }
  ],
  "sections": [
    {
      "title": "1. How the Web Works",
      "topics": [
        "The Client-Server Architecture: Browsers, Servers, IP Addresses, DNS Lookups",
        "HTTP/HTTPS Protocols: Requests, Responses, Status Codes (200, 404, 500)",
        "The Role of the Three Web Technologies: HTML (Structure), CSS (Style), JS (Behavior)",
        "Setting Up VS Code, Live Server Extension, and Project Directories"
      ]
    },
    {
      "title": "2. HTML Basics: Elements, Tags & Attributes",
      "topics": [
        "The Anatomy of an HTML Tag: Opening Tag, Content, Closing Tag",
        "Void / Self-Closing Elements (<img>, <input>, <br>, <hr>)",
        "Element Attributes: name=\"value\" Syntax (id, class, src, href)",
        "The Core Document Skeleton: <!DOCTYPE html>, <html>, <head>, <body>"
      ]
    },
    {
      "title": "3. Structuring Text Content",
      "topics": [
        "Heading Hierarchy: Rules for <h1> Through <h6>",
        "Paragraphs (<p>) and Line Breaks (<br>)",
        "Lists: Unordered Lists (<ul>), Ordered Lists (<ol>), and List Items (<li>)",
        "Inline Formatting: <strong>, <em>, <span> vs Block Level Elements"
      ]
    },
    {
      "title": "4. Hyperlinks & Navigation",
      "topics": [
        "The Anchor Element (<a>) and href Attributes",
        "Relative File Paths (about.html, ./sub/page.html) vs Absolute URLs",
        "Opening Links in New Tabs (target=\"_blank\" and rel=\"noopener\")",
        "Creating Clickable Phone and Email Links (tel:, mailto:)"
      ]
    },
    {
      "title": "5. Images & Visual Media",
      "topics": [
        "The <img> Element: src and alt Attributes (Accessibility & SEO)",
        "Image File Formats: WebP, SVG, PNG, JPEG (When to Use What)",
        "Image Sizing with width and height Attributes to Prevent Layout Shifts",
        "Responsive Images with max-width: 100%"
      ]
    },
    {
      "title": "6. Semantic HTML5 Layout Structure",
      "topics": [
        "Why Semantics Matter: Screen Readers, Search Engines, and Maintainability",
        "Structural Landmarks: <header>, <nav>, <main>, <footer>",
        "Content Containers: <article>, <section>, <aside>",
        "Migrating Away from 'Div Soup'"
      ]
    },
    {
      "title": "7. Introduction to CSS: Syntax & Selectors",
      "topics": [
        "Three Ways to Add CSS: Inline, Internal (<style>), External (<link>)",
        "CSS Rule Anatomy: Selector, Declaration Block, Properties, Values",
        "Basic Selectors: Element, Class (.class), ID (#id)",
        "Grouping Selectors and Universal Selector (*)"
      ]
    },
    {
      "title": "8. Colors, Typography & Backgrounds",
      "topics": [
        "Color Formats: Named Colors, Hex (#ffffff), RGB, HSL",
        "Typography: font-family, System Fonts, Importing Google Fonts",
        "Font Styling: font-size, font-weight, line-height, text-align, text-decoration",
        "Backgrounds: background-color, background-image, background-size: cover"
      ]
    },
    {
      "title": "9. The CSS Box Model",
      "topics": [
        "Box Model Anatomy: Content, Padding, Border, Margin",
        "The Universal Reset: * { box-sizing: border-box; }",
        "Margin vs Padding: When to Use What",
        "Margin Collapsing and Center Alignment with margin: 0 auto"
      ]
    },
    {
      "title": "10. The Display Property & Normal Document Flow",
      "topics": [
        "Block-Level Elements (Full Width, New Line)",
        "Inline Elements (Flow With Text, Width/Height Ignored)",
        "Inline-Block Elements (Flow With Text, Accepts Dimensions)",
        "Hiding Elements: display: none vs visibility: hidden"
      ]
    },
    {
      "title": "11. Modern Layout with Flexbox",
      "topics": [
        "Creating a Flex Container: display: flex",
        "Aligning Along Main Axis: justify-content (center, space-between)",
        "Aligning Along Cross Axis: align-items (center, stretch)",
        "Flex Direction: flex-direction: column vs row",
        "Spacing Items Elegantly with the gap Property"
      ]
    },
    {
      "title": "12. Responsive Design & Media Queries",
      "topics": [
        "The Viewport Meta Tag Requirement",
        "Media Queries: @media (min-width: 768px)",
        "Mobile-First Design Philosophy",
        "Building a Responsive Mobile-to-Desktop Navigation Bar"
      ]
    },
    {
      "title": "13. HTML Forms & User Input",
      "topics": [
        "The <form> Tag, Input Fields, and <label for=\"id\"> Association",
        "Input Types: text, email, password, number, submit",
        "Client-Side Validation: required, minlength, type checking"
      ]
    },
    {
      "title": "14. Inspecting & Debugging with DevTools",
      "topics": [
        "Opening Chrome/Firefox DevTools (F12 / Right-Click -> Inspect)",
        "Inspecting the Computed Box Model and DOM Elements",
        "Live Editing Styles and Simulating Mobile Devices"
      ]
    },
    {
      "title": "15. Capstone Engineering Projects",
      "topics": [
        "Project 1: Fully Responsive Personal Portfolio & Curriculum Vitae Website",
        "Project 2: Responsive Modern Product Showcase Landing Page with Flexbox"
      ]
    }
  ]
};
