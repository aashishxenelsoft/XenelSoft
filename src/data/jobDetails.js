const flutterDetail = {
  aboutRole:
    "We are looking for a talented Flutter Developer with 3+ years of experience in building cross-platform mobile applications. The ideal candidate should have strong expertise in Flutter/Dart, mobile app architecture, and state management, along with hands-on experience in integrating APIs and deploying apps to the Play Store and App Store.",
  responsibilities: [
    "Design and develop high-quality cross-platform mobile applications using Flutter.",
    "Write clean, maintainable, and efficient code following best practices.",
    "Work with RESTful APIs, third-party libraries, and cloud services.",
    "Collaborate with designers, product managers, and backend developers to deliver seamless experiences.",
    "Implement effective state management solutions (e.g., Provider, Bloc, Riverpod, GetX).",
    "Optimize applications for performance, responsiveness, and scalability.",
    "Debug and resolve technical issues, ensuring smooth functionality across platforms.",
    "Deploy and maintain applications on Google Play Store and Apple App Store.",
  ],
  requiredSkills: [
    "Minimum 3+ years of professional experience in mobile app development, with at least 2+ years in Flutter/Dart.",
    "Strong knowledge of mobile app architecture, state management, and design patterns.",
    "Experience with Firebase, Push Notifications, In-App Purchases, and Analytics.",
    "Familiarity with REST APIs, JSON, and third-party integrations.",
    "Hands-on experience with version control tools (Git, Bitbucket, etc.).",
    "Strong problem-solving, debugging, and analytical skills.",
    "Excellent communication and teamwork abilities.",
  ],
  preferredSkills: [
    "Experience with native Android (Java/Kotlin) or iOS (Swift/Objective-C) development.",
    "Knowledge of CI/CD pipelines and cloud platforms (AWS, Azure, GCP).",
    "Familiarity with Agile/Scrum methodology.",
  ],
  perksBenefits: [
    "Competitive salary with performance-based incentives.",
    "Opportunity to work on innovative and large-scale mobile applications.",
    "Collaborative and growth-oriented work culture.",
    "Continuous learning and career development opportunities.",
    "Education Criteria: B.Tech / M.Tech / MCA (Regular).",
  ],
};

function buildRoleDetail(job) {
  const role = job.title;

  return {
    aboutRole: `We are looking for a talented ${role} with ${job.experience} years of experience to join our team in ${job.location}. You will contribute to impactful digital products while collaborating with cross-functional teams to deliver reliable, scalable solutions.`,
    responsibilities: [
      `Design, develop, and maintain solutions as a ${role}.`,
      "Write clean, maintainable, and well-documented code.",
      "Collaborate with designers, developers, and stakeholders.",
      "Participate in code reviews and technical discussions.",
      "Troubleshoot, debug, and optimize application performance.",
      "Follow best practices for security, quality, and delivery.",
      "Stay current with industry trends and emerging technologies.",
    ],
    requiredSkills: [
      `${job.experience} years of relevant professional experience.`,
      `Proven expertise aligned with the ${role} role.`,
      "Strong problem-solving and communication skills.",
      "Ability to work independently and within a team.",
      "Experience with modern development workflows and Git.",
    ],
    preferredSkills: [
      "Experience in Agile/Scrum environments.",
      "Exposure to cross-functional product delivery.",
      "Additional certifications or portfolio work is a plus.",
    ],
    perksBenefits: [
      "Competitive salary based on experience.",
      "Growth-oriented work culture.",
      "Opportunity to work on diverse projects.",
      "Collaborative and innovative team environment.",
      "Education Criteria: B.Tech / M.Tech / MCA (Regular).",
    ],
  };
}

const jobDetailMap = {
  "flutter-developer": flutterDetail,
};

export function getJobDetail(job) {
  return jobDetailMap[job.id] ?? buildRoleDetail(job);
}
