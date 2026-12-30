import {
  siAngular,
  siBootstrap,
  siC,
  siCplusplus,
  siCss,
  siDatabricks,
  siDjango,
  siDotnet,
  siGit,
  siGo,
  siGooglegemini,
  siGnubash,
  siHackthebox,
  siHtml5,
  siJavascript,
  siJquery,
  siKotlin,
  siLeetcode,
  siMongodb,
  siMysql,
  siNodedotjs,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPhp,
  siPostgresql,
  siPython,
  siR,
  siReact,
  siRust,
  siSass,
  siScipy,
  siScratch,
  siSwift,
  siTypescript,
  siVuedotjs,
  siXml,
} from "simple-icons";

export type CourseIllustration =
  | "terminal"
  | "database"
  | "palette"
  | "wrench"
  | "browser"
  | "spreadsheet"
  | "cloud"
  | "server"
  | "network"
  | "toolkit"
  | "shield"
  | "brackets";

export type CourseLogoAsset =
  | { hex: string; path: string }
  | { illustration: CourseIllustration };

const illustration = (name: CourseIllustration): CourseLogoAsset => ({ illustration: name });

export const courseLogos: Record<string, CourseLogoAsset> = {
  "intro-programming": siScratch,
  git: siGit,
  html: siHtml5,
  css: siCss,
  javascript: siJavascript,
  sql: illustration("database"),
  mysql: siMysql,
  nodejs: siNodedotjs,
  react: siReact,
  typescript: siTypescript,
  mongodb: siMongodb,
  python: siPython,
  numpy: siNumpy,
  pandas: siPandas,
  scipy: siScipy,
  java: siOpenjdk,
  kotlin: siKotlin,
  php: siPhp,
  go: siGo,
  rust: siRust,
  r: siR,
  vue: siVuedotjs,
  jquery: siJquery,
  sass: siSass,
  nocss: illustration("palette"),
  xml: siXml,
  swift: siSwift,
  "gen-ai": siGooglegemini,
  howto: illustration("wrench"),
  tools: illustration("toolkit"),
  ai: illustration("network"),
  angular: siAngular,
  angularjs: illustration("shield"),
  asp: illustration("server"),
  aws: illustration("cloud"),
  bash: siGnubash,
  bootstrap: siBootstrap,
  c: siC,
  cpp: siCplusplus,
  cybersecurity: siHackthebox,
  "data-science": siDatabricks,
  dsa: siLeetcode,
  django: siDjango,
  excel: illustration("spreadsheet"),
  "intro-html-css": illustration("browser"),
  postgresql: siPostgresql,
  csharp: siDotnet,
  nextjs: illustration("browser"),
  tailwind: illustration("palette"),
  docker: illustration("server"),
  kubernetes: illustration("network"),
  fastapi: illustration("terminal"),
  flutter: illustration("browser"),
  dart: illustration("brackets"),
  redis: illustration("database"),
  graphql: illustration("network"),
  pytorch: illustration("network"),
  solidity: illustration("shield"),
  ruby: illustration("toolkit"),
  "system-design": illustration("server"),
};