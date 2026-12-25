export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "oracle-retail-xstore",
    title: "Oracle Retail Xstore",
    skills: [
      "Xstore v21",
      "Xstore v23",
      "Xstore v25",
      "Upgrade & Implementation",
      "POS Testing",
      "Version Migration",
    ],
  },
  {
    id: "qa-test-engineering",
    title: "QA & Test Engineering",
    skills: [
      "Test Strategy",
      "Test Planning",
      "Functional",
      "Integration",
      "System",
      "Regression",
      "UAT",
      "Exploratory",
    ],
  },
  {
    id: "testing-automation",
    title: "Testing Automation",
    skills: [
      "Selenium WebDriver",
      "Java",
      "TestNG",
      "Jenkins",
      "Regression Automation",
    ],
  },
  {
    id: "deployment-production",
    title: "Deployment & Production",
    skills: [
      "Deployment Support",
      "Post-Deployment Validation",
      "Production Readiness",
      "Defect Verification",
      "Production Support",
    ],
  },
  {
    id: "retail-applications",
    title: "Retail Applications",
    skills: [
      "POS Transactions",
      "Sales",
      "Returns",
      "Promotions",
      "Inventory",
      "Customer Search",
      "Gift Registry",
      "GST Tax Engine",
    ],
  },
  {
    id: "omnichannel",
    title: "Omnichannel & Integrations",
    skills: [
      "BOPIS",
      "BORIS",
      "CRM Integration",
      "Campaign Management",
      "Retail Business Rules",
    ],
  },
  {
    id: "defect-quality",
    title: "Defect & Quality",
    skills: [
      "JIRA",
      "Defect Lifecycle",
      "Defect Triage",
      "Severity / Priority",
      "Root Cause Analysis",
      "Test Coverage",
      "QA Metrics",
    ],
  },
  {
    id: "data-application",
    title: "Data & Application Testing",
    skills: [
      "SQL",
      "Backend Validation",
      "Web Testing",
      "Mobile Testing",
      "Cross-Browser & Device Testing",
      "I18N / L10N",
    ],
  },
  {
    id: "delivery-collaboration",
    title: "Delivery & Collaboration",
    skills: [
      "Agile",
      "SDLC",
      "STLC",
      "BRD / FRD Analysis",
      "Business Requirement Validation",
      "Stakeholder Management",
      "Team Mentoring",
    ],
  },
];
