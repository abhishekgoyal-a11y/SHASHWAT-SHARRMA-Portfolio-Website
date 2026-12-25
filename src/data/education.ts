export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
};

export type Achievement = {
  title: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "MBA — Marketing",
    institution: "St Joseph's Evening College (Autonomous), Bengaluru",
    period: "2020",
  },
  {
    degree: "B.E. — Electronics & Telecommunication",
    institution: "Mahakal Institute of Technology & Science, Ujjain",
    period: "2015",
  },
];

export const certifications: Certification[] = [
  {
    title: "Oracle Xstore Point of Service Functional Implementation Specialist",
    issuer: "Oracle",
  },
];

export const achievements: Achievement[] = [];
