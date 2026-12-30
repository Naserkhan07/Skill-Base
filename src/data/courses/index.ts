import type { CourseProfile } from "./types";
import { htmlProfile } from "./html";
import { cssProfile } from "./css";
import { javascriptProfile } from "./javascript";
import { sqlProfile } from "./sql";
import { pythonProfile } from "./python";
import { javaProfile } from "./java";
import { phpProfile } from "./php";
import { howtoProfile } from "./howto";
import { noCssProfile } from "./nocss";
import { cProfile } from "./c";
import { cppProfile } from "./cpp";
import { csharpProfile } from "./csharp";
import { reactProfile } from "./react";
import { mysqlProfile } from "./mysql";
import { jqueryProfile } from "./jquery";
import { excelProfile } from "./excel";
import { xmlProfile } from "./xml";
import { djangoProfile } from "./django";
import { numpyProfile } from "./numpy";
import { pandasProfile } from "./pandas";
import { awsProfile } from "./aws";
import { bootstrapProfile } from "./bootstrap";
import { nodejsProfile } from "./nodejs";
import { dsaProfile } from "./dsa";
import { typescriptProfile } from "./typescript";
import { angularProfile } from "./angular";
import { angularjsProfile } from "./angularjs";
import { gitProfile } from "./git";
import { postgresqlProfile } from "./postgresql";
import { mongodbProfile } from "./mongodb";
import { aspProfile } from "./asp";
import { aiProfile } from "./ai";
import { rProfile } from "./r";
import { goProfile } from "./go";
import { kotlinProfile } from "./kotlin";
import { swiftProfile } from "./swift";
import { sassProfile } from "./sass";
import { vueProfile } from "./vue";
import { genAiProfile } from "./gen-ai";
import { scipyProfile } from "./scipy";
import { cybersecurityProfile } from "./cybersecurity";
import { dataScienceProfile } from "./data-science";
import { introProgrammingProfile } from "./intro-programming";
import { introHtmlCssProfile } from "./intro-html-css";
import { bashProfile } from "./bash";
import { rustProfile } from "./rust";
import { toolsProfile } from "./tools";
import { nextjsProfile } from "./nextjs";
import { tailwindProfile } from "./tailwind";
import { dockerProfile } from "./docker";
import { kubernetesProfile } from "./kubernetes";
import { fastapiProfile } from "./fastapi";
import { flutterProfile } from "./flutter";
import { dartProfile } from "./dart";
import { redisProfile } from "./redis";
import { graphqlProfile } from "./graphql";
import { pytorchProfile } from "./pytorch";
import { solidityProfile } from "./solidity";
import { rubyProfile } from "./ruby";
import { systemDesignProfile } from "./system-design";

export const courseProfiles: Record<string, CourseProfile> = {
  html: htmlProfile,
  css: cssProfile,
  javascript: javascriptProfile,
  sql: sqlProfile,
  python: pythonProfile,
  java: javaProfile,
  php: phpProfile,
  howto: howtoProfile,
  nocss: noCssProfile,
  c: cProfile,
  cpp: cppProfile,
  csharp: csharpProfile,
  react: reactProfile,
  mysql: mysqlProfile,
  jquery: jqueryProfile,
  excel: excelProfile,
  xml: xmlProfile,
  django: djangoProfile,
  numpy: numpyProfile,
  pandas: pandasProfile,
  aws: awsProfile,
  bootstrap: bootstrapProfile,
  nodejs: nodejsProfile,
  dsa: dsaProfile,
  typescript: typescriptProfile,
  angular: angularProfile,
  angularjs: angularjsProfile,
  git: gitProfile,
  postgresql: postgresqlProfile,
  mongodb: mongodbProfile,
  asp: aspProfile,
  ai: aiProfile,
  r: rProfile,
  go: goProfile,
  kotlin: kotlinProfile,
  swift: swiftProfile,
  sass: sassProfile,
  vue: vueProfile,
  "gen-ai": genAiProfile,
  scipy: scipyProfile,
  cybersecurity: cybersecurityProfile,
  "data-science": dataScienceProfile,
  "intro-programming": introProgrammingProfile,
  "intro-html-css": introHtmlCssProfile,
  bash: bashProfile,
  rust: rustProfile,
  tools: toolsProfile,
  nextjs: nextjsProfile,
  tailwind: tailwindProfile,
  docker: dockerProfile,
  kubernetes: kubernetesProfile,
  fastapi: fastapiProfile,
  flutter: flutterProfile,
  dart: dartProfile,
  redis: redisProfile,
  graphql: graphqlProfile,
  pytorch: pytorchProfile,
  solidity: solidityProfile,
  ruby: rubyProfile,
  "system-design": systemDesignProfile,
};