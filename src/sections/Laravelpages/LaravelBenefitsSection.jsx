import Image from "next/image";
import Link from "next/link";
import laravelIcon1 from "@/src/assets/homepage/laravel_1.png";
import laravelIcon2 from "@/src/assets/homepage/laravel_2.png";
import laravelIcon3 from "@/src/assets/homepage/laravel_3.png";
import laravelIcon4 from "@/src/assets/homepage/laravel_4.png";
import laravelIcon5 from "@/src/assets/homepage/laravel_5.png";
import laravelIcon6 from "@/src/assets/homepage/laravel_6.png";
import "./LaravelBenefitsSection.css";

const BENEFIT_CARDS = [
  {
    id: "mvc-structure",
    icon: laravelIcon1,
    title: "MVC Structure: Organizing Your Website",
    description:
      "It is used to organize how a website works. The Model handles the data, the View is what the user sees on the website, & the Controller tells the website what to show to the user.",
  },
  {
    id: "artisan-cli",
    icon: laravelIcon2,
    title: "Artisan CLI: Your Handy Developer Tool",
    description:
      "Think of it like a helper that can move & manage data quickly, handle databases with ease, automatically create common pieces of code, & simplify the development process.",
  },
  {
    id: "authentication",
    icon: laravelIcon3,
    title: "Built-In Authentication: Easy Login & Security",
    description:
      "You can set up user registration & login features. It protects your users' information, keeping your app secure. Additionally, you can control who has access to different parts of your app.",
  },
  {
    id: "blade-template",
    icon: laravelIcon4,
    title: "Blade Template Engine: Simplifying Web Design",
    description:
      "It connects your website's data to the design, simplifies code by allowing you to insert & manage code inside your design effortlessly, and offers flexible output, letting you send content wherever you need.",
  },
  {
    id: "eloquent-orm",
    icon: laravelIcon5,
    title: "Eloquent ORM: Easy Database Management",
    description:
      "It lets you easily retrieve, add, or update information in your database, simplifies connections by linking each database table to a model & allows you to perform actions like adding, updating, or deleting data.",
  },
  {
    id: "redis",
    icon: laravelIcon6,
    title: "Redis: Fast Data Storage",
    description:
      "It stores data temporarily, so your website gets data much quicker, speeds up web apps by caching data to reduce the time it takes to fetch information, and supports different data types like strings, lists, and sets.",
  },
];

export default function LaravelBenefitsSection() {
  return (
    <section className="laravel-benefits-section" aria-labelledby="laravel-benefits-heading">
      <div className="laravel-benefits-container">
        <h2 id="laravel-benefits-heading" className="laravel-benefits-title">
          Best Choice For Modern Web Development
        </h2>

        <p className="laravel-benefits-intro">
          Laravel is a powerful PHP framework built for modern web applications. It offers an
          elegant syntax, robust tools, and scalable architecture — making it easy to build secure,
          high-performance apps without sacrificing speed or flexibility.
        </p>

        <h3 className="laravel-benefits-subtitle">
          Core Benefits Of <span className="laravel-benefits-subtitle-accent">Laravel</span>
        </h3>

        <div className="laravel-benefits-grid">
          {BENEFIT_CARDS.map((card) => (
            <article key={card.id} className="laravel-benefits-card">
              <div className="laravel-benefits-card-icon-wrap">
                <Image
                  src={card.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="laravel-benefits-card-icon"
                />
              </div>
              <div className="laravel-benefits-card-body">
                <h4 className="laravel-benefits-card-title">{card.title}</h4>
                <p className="laravel-benefits-card-desc">{card.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="laravel-benefits-footer">
          We offer advanced full-stack Laravel development services to build commendable web and
          mobile applications for startups and enterprises.
        </p>

        <div className="laravel-benefits-cta-wrap">
          <Link href="#faq" className="laravel-benefits-cta">
            Keep Exploring
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
