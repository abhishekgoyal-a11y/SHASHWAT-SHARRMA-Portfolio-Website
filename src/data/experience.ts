export type StackGroup = { label: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stackGroups: StackGroup[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Lead Test Engineer",
    company: "Valtech India Systems Pvt. Ltd.",
    period: "Aug 2024 – Present",
    location: "Bengaluru, India",
    summary:
      "QA Lead for Oracle Retail Xstore v21, v23, and v25 upgrade and implementation activities — driving test planning, deployment support, UAT, Selenium + Java regression automation, and production readiness for high-traffic retail releases.",
    achievements: [
      "Lead QA strategy and execution for Oracle Retail Xstore v21, v23 and v25 upgrade / implementation activities.",
      "Drive test planning, execution and release validation across critical retail POS workflows.",
      "Perform Xstore upgrade testing across Sales, Returns, Promotions, Inventory, and customer-facing POS flows.",
      "Validate Xstore v25 functionality across upgraded POS flows and support issue identification and resolution during implementation.",
      "Lead regression and UAT testing for Xstore upgrades, ensuring business-critical functionality remains stable after version changes.",
      "Support deployment activities — build validation, defect verification and post-deployment testing.",
      "Perform production validation and support to identify release issues early and ensure stable retail operations.",
      "Partner with business and client teams to convert business requirements into test scenarios and acceptance criteria.",
      "Lead defect triage with developers and stakeholders, prioritizing issues by business impact, severity, and release risk.",
      "Own production readiness and UAT coordination for retail releases — including high-traffic seasonal deployments.",
      "Lead and mentor QA engineers while reviewing test cases, test coverage, and test execution results.",
      "Build and optimize Selenium + Java automation for regression coverage and faster release validation.",
      "Monitor QA metrics, test coverage, and defect trends to provide clear release insights to leadership.",
    ],
    stackGroups: [
      { label: "Oracle Retail Xstore", items: ["v21", "v23", "v25", "Upgrade", "Implementation"] },
      { label: "Automation", items: ["Selenium WebDriver", "Java", "TestNG", "Jenkins"] },
      { label: "Testing", items: ["Functional", "Regression", "UAT", "Production Validation"] },
      { label: "Tools", items: ["JIRA"] },
      { label: "Leadership", items: ["QA Strategy", "Team Mentoring", "Defect Triage"] },
    ],
  },
  {
    role: "Senior IT Consultant",
    company: "Logic Information Systems (India) Pvt. Ltd.",
    period: "Mar 2022 – Aug 2024",
    location: "Bengaluru, India",
    summary:
      "Oracle Retail Xstore POS testing and implementation across retail store rollouts — covering Sales, Returns, Inventory, Customer Search, Gift Registry, GST Tax Engine, patch deployments, and CRM promotions.",
    achievements: [
      "Led Oracle Retail Xstore POS testing and implementation across retail store rollouts.",
      "Created and validated test scenarios from BRDs, FRDs, and business requirements.",
      "Tested Sales, Returns, Inventory, Customer Search, Gift Registry, and GST Tax Engine workflows.",
      "Executed functional, integration, regression and UAT testing for Xstore releases and enhancements.",
      "Supported patch deployments and immediate production fixes through rapid validation and defect verification.",
      "Performed deployment and rollout testing to ensure stable store releases.",
      "Used Jenkins to support testing for store rollout and patch deployment activities.",
      "Investigated high-priority issues through root cause and impact analysis with development teams.",
      "Validated CRM promotions, campaign logic, and retail business rules across connected systems.",
      "Managed defects in JIRA, coordinated triage, and tracked issues through resolution.",
    ],
    stackGroups: [
      { label: "Oracle Retail Xstore", items: ["POS Testing", "Implementation", "Store Rollout"] },
      { label: "Modules", items: ["Sales", "Returns", "Inventory", "Customer Search", "Gift Registry", "GST Tax Engine"] },
      { label: "CI/CD", items: ["Jenkins"] },
      { label: "Integrations", items: ["CRM Promotions", "Campaign Management", "Business Rules"] },
      { label: "Tools", items: ["JIRA"] },
    ],
  },
  {
    role: "Senior Software Test Engineer",
    company: "Qapitol QA Services Pvt. Ltd.",
    period: "Dec 2018 – Mar 2022",
    location: "Bengaluru, India",
    summary:
      "Functional, regression, and exploratory testing for mobile applications across multiple Android devices — including ADB / DDMS log capture, cross-network compatibility (2G / 3G / 4G / Wi-Fi / offline), and QA process improvements.",
    achievements: [
      "Executed functional, regression and exploratory testing for mobile applications across multiple Android devices.",
      "Designed test scenarios covering installation, interruption, recovery, compatibility, and edge cases.",
      "Performed device, OS, screen resolution, and network compatibility testing across 2G, 3G, 4G, Wi-Fi, and offline conditions.",
      "Used ADB and DDMS for log capture and defect investigation.",
      "Managed defects through JIRA and worked with developers on root-cause analysis and resolution.",
      "Identified coverage gaps and contributed to QA process and test strategy improvements.",
    ],
    stackGroups: [
      { label: "Mobile Testing", items: ["Android", "ADB", "DDMS", "Device Compatibility"] },
      { label: "Testing", items: ["Functional", "Regression", "Exploratory"] },
      { label: "Network", items: ["2G / 3G / 4G", "Wi-Fi", "Offline"] },
      { label: "Tools", items: ["JIRA"] },
    ],
  },
  {
    role: "Software Test Engineer",
    company: "Test Yantra Software Solutions India Pvt. Ltd.",
    period: "Oct 2017 – Nov 2018",
    location: "Bengaluru, India",
    summary:
      "Manual test case design, regression, and cross-platform web application testing across browsers, operating systems, and devices — with JIRA-driven defect lifecycle management.",
    achievements: [
      "Designed and executed manual test cases, regression testing, and cross-platform testing.",
      "Validated web applications across browsers, operating systems, and devices.",
      "Managed defect lifecycle in JIRA — including severity, priority, retesting, and closure.",
      "Prepared QA reports covering test execution, defect status, and test coverage.",
    ],
    stackGroups: [
      { label: "Testing", items: ["Manual", "Regression", "Cross-Platform"] },
      { label: "Platforms", items: ["Web", "Multiple Browsers", "Multiple OS"] },
      { label: "Tools", items: ["JIRA"] },
    ],
  },
  {
    role: "Process Analyst",
    company: "Teleperformance",
    period: "Aug 2015 – Nov 2016",
    location: "Indore, India",
    summary:
      "Analyzed operational workflows, supported SOP documentation, KPI reporting, process audits, and compliance checks.",
    achievements: [
      "Analyzed operational workflows and identified process improvement opportunities.",
      "Supported SOP documentation, KPI reporting, process audits, and compliance checks.",
    ],
    stackGroups: [
      { label: "Process", items: ["Workflow Analysis", "SOP Documentation", "KPI Reporting"] },
      { label: "Compliance", items: ["Process Audits", "Compliance Checks"] },
    ],
  },
];
