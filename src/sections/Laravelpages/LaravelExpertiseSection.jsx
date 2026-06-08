import Image from "next/image";
import laravelIcon7 from "@/src/assets/homepage/laravel_7.png";
import laravelIcon8 from "@/src/assets/homepage/laravel_8.png";
import laravelIcon9 from "@/src/assets/homepage/laravel_9.png";
import laravelIcon10 from "@/src/assets/homepage/laravel_10.png";
import laravelIcon11 from "@/src/assets/homepage/laravel_11.png";
import laravelIcon12 from "@/src/assets/homepage/laravel_12.png";
import "./LaravelExpertiseSection.css";

const EXPERTISE_CARDS = [
  {
    id: "ecommerce",
    icon: laravelIcon7,
    title: "Laravel E-Commerce Development Services",
    description:
      "It helps create powerful & secure shopping websites that handle everything—showcasing your products, managing customer accounts, processing payments, and tracking orders—all in one place.",
  },
  {
    id: "crm",
    icon: laravelIcon8,
    title: "Laravel CRM Development",
    description:
      "Imagine having a tool that keeps all your customer information and sales data in one place, helping you build stronger relationships & grow your business. That's what a Laravel CRM (Customer Relationship Management) system does.",
  },
  {
    id: "plugin",
    icon: laravelIcon9,
    title: "Laravel Plugin Development",
    description:
      "Think of Laravel plugins as little tools that add new features to your website or app, making it more powerful and user-friendly. These plugins, called \"packages\" in Laravel, are reusable bits of code built for specific tasks.",
  },
  {
    id: "extension",
    icon: laravelIcon10,
    title: "Laravel Extension Development",
    description:
      "Adding extra tools to your web app to make it even better is what Laravel extension development is all about. It allows you to improve your app's functionality by adding features that fit your needs.",
  },
  {
    id: "cloud",
    icon: laravelIcon11,
    title: "Laravel Cloud Development",
    description:
      "It helps your app automatically adjust to handle traffic & easily store and access data without worrying about running out of space. Updates are faster and easier to apply, keeping your app up to date without hassle.",
  },
  {
    id: "api-integration",
    icon: laravelIcon12,
    title: "Laravel Third-Party API Integration",
    description:
      "Connecting your Laravel application with third-party APIs allows you to add powerful features like payment systems, social logins, & email marketing & improve user experience with services like location tracking or weather updates.",
  },
];

export default function LaravelExpertiseSection() {
  return (
    <section className="laravel-expertise-section" aria-labelledby="laravel-expertise-heading">
      <div className="laravel-expertise-container">
        <h2 id="laravel-expertise-heading" className="laravel-expertise-title">
          Our Laravel Expertise
        </h2>
        <p className="laravel-expertise-lead">
          Reliable, Customizable, and Efficient Services for Every Business
        </p>

        <div className="laravel-expertise-grid">
          {EXPERTISE_CARDS.map((card) => (
            <article key={card.id} className="laravel-expertise-card">
              <div className="laravel-expertise-card-head">
                <Image
                  src={card.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="laravel-expertise-card-icon"
                />
                <h3 className="laravel-expertise-card-title">{card.title}</h3>
              </div>
              <p className="laravel-expertise-card-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
