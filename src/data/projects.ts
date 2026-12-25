export type Project = {
  id: string;
  name: string;
  description: string;
  approach: string[];
  impact?: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "xstore-v25-upgrade",
    name: "Oracle Retail Xstore v25 — Upgrade & Implementation (Valtech)",
    description:
      "QA Lead ownership for Oracle Retail Xstore v25 upgrade and implementation — driving test strategy, regression, UAT, deployment support, and production readiness across critical POS flows.",
    approach: [
      "Xstore v21 → v23 → v25 upgrade test strategy and planning",
      "Regression + UAT execution across Sales, Returns, Promotions, Inventory, and POS",
      "Build validation, defect verification, post-deployment testing",
      "Selenium + Java + TestNG regression automation on Jenkins",
      "Production readiness and seasonal-release coordination",
    ],
    impact:
      "Kept business-critical POS functionality stable across major Xstore version changes for high-traffic retail releases.",
    tech: ["Oracle Retail Xstore v25", "Selenium", "Java", "TestNG", "Jenkins", "JIRA"],
  },
  {
    id: "xstore-pos-rollout",
    name: "Oracle Retail Xstore POS — Store Rollout & Patch Deployments (Logic Info)",
    description:
      "End-to-end Xstore POS testing and rollout across retail stores — Sales, Returns, Inventory, Customer Search, Gift Registry, GST Tax Engine — with rapid validation for patch and production fixes.",
    approach: [
      "BRD / FRD analysis to test scenario design",
      "Functional, integration, regression and UAT for Xstore releases",
      "Rapid validation for patch deployments and production hotfixes",
      "Jenkins-based rollout and patch testing",
      "Root cause and impact analysis with dev teams",
    ],
    impact:
      "Enabled stable store releases and rapid production issue resolution across retail rollouts.",
    tech: ["Oracle Retail Xstore", "Jenkins", "JIRA", "SQL", "BRD / FRD"],
  },
  {
    id: "crm-promotions-campaigns",
    name: "CRM Promotions & Campaign Logic Validation",
    description:
      "Validated CRM promotions, campaign logic, and retail business rules across connected systems — ensuring omnichannel consistency.",
    approach: [
      "End-to-end validation of CRM promotion workflows",
      "Campaign logic and business-rule testing across connected systems",
      "Defect lifecycle management in JIRA",
      "Cross-system integration validation",
    ],
    impact:
      "Protected promotional integrity across the connected retail stack.",
    tech: ["CRM Integration", "Campaign Management", "Retail Business Rules", "JIRA"],
  },
  {
    id: "mobile-app-qa",
    name: "Mobile Application QA (Android)",
    description:
      "Functional, regression, and exploratory QA for Android mobile apps — including installation, interruption, recovery, and network compatibility across 2G / 3G / 4G / Wi-Fi / offline.",
    approach: [
      "Test scenario design for install, interruption, recovery, compatibility, edge cases",
      "Device, OS, screen resolution, and network compatibility testing",
      "ADB and DDMS for log capture and defect investigation",
      "Defect triage and QA process improvement contributions",
    ],
    impact:
      "Improved mobile app robustness across devices and network conditions.",
    tech: ["Android", "ADB", "DDMS", "JIRA", "2G / 3G / 4G / Wi-Fi"],
  },
  {
    id: "cross-platform-web-qa",
    name: "Cross-Platform Web Application QA",
    description:
      "Manual, regression, and cross-platform testing of web applications — browser, OS, and device coverage with JIRA-driven defect lifecycle.",
    approach: [
      "Manual test case design and regression execution",
      "Cross-browser, cross-OS, and cross-device validation",
      "Severity / priority-based defect tracking in JIRA",
      "QA reporting covering execution, defect status, and coverage",
    ],
    impact:
      "Shipped stable web apps across diverse browser / OS / device combinations.",
    tech: ["Web Testing", "Cross-Browser", "Cross-Device", "JIRA"],
  },
];
