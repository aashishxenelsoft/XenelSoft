export const jobOpenings = [
  {
    id: "flutter-developer",
    title: "Flutter Developer",
    location: "Noida",
    salary: "Depends on the experience",
    experience: "3+",
    description:
      "We are looking for a skilled Flutter Developer to build and maintain cross-platform mobile applications. Strong Dart fundamentals, state management, and API integration experience required.",
  },
  {
    id: "nodejs-developer",
    title: "Node.js Developer",
    location: "Noida",
    salary: "Depends on the experience",
    experience: "3+",
    description:
      "Join our backend team to design scalable APIs and services with Node.js. Experience with Express/Nest, databases, and REST or GraphQL architectures is essential.",
  },
  {
    id: "sr-nodejs-developer",
    title: "Sr. Node.js Developer",
    location: "Noida",
    salary: "Depends on the experience",
    experience: "3+",
    description:
      "Lead backend initiatives, mentor developers, and architect high-performance Node.js solutions. Proven experience in system design and production deployments expected.",
  },
  {
    id: "php-laravel-developer",
    title: "PHP Laravel Developer",
    location: "Noida",
    salary: "Depends on the experience",
    experience: "3+",
    description:
      "Develop robust web applications using PHP and Laravel. You should be comfortable with MVC patterns, Eloquent, migrations, and integrating third-party services.",
  },
  {
    id: "senior-php-laravel-developer",
    title: "Senior PHP Laravel Developer",
    location: "Noida",
    salary: "Depends on the experience",
    experience: "3+",
    description:
      "Own complex Laravel modules, code reviews, and performance optimization. Strong expertise in Laravel ecosystem, queues, caching, and secure coding practices.",
  },
  {
    id: "ui-ux-designer",
    title: "UI&UX Designer",
    location: "Noida",
    salary: "Depends on the experience",
    experience: "3+",
    description:
      "Create intuitive interfaces and polished visual designs for web and mobile products. Proficiency in Figma, design systems, and user-centered workflows is required.",
  },
  {
    id: "react-native",
    title: "React Native",
    location: "Noida",
    salary: "Depends on the experience",
    experience: "3+",
    description:
      "Build performant mobile apps with React Native for iOS and Android. Experience with navigation, native modules, and publishing to app stores is preferred.",
  },
  {
    id: "senior-react-native",
    title: "Senior React Native",
    location: "Noida",
    salary: "Depends on the experience",
    experience: "3+",
    description:
      "Drive mobile architecture, best practices, and delivery for React Native projects. Deep knowledge of performance tuning and team collaboration is expected.",
  },
];

export function getJobBySlug(slug) {
  return jobOpenings.find((job) => job.id === slug) ?? null;
}
