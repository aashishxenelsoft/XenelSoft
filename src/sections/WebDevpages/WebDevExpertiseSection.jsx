import "./WebDevExpertiseSection.css";

const EXPERTISE_CARDS = [
  {
    id: "shopify",
    title: "Shopify",
    description:
      "Shopify is a powerful eCommerce platform that provides businesses with an easy-to-use, flexible solution for building and growing online stores.",
  },
  {
    id: "magento",
    title: "Magento",
    description:
      "Magento is an open-source web development platform (CMS) similar to Drupal or WordPress. It provides advanced accessibility and supports connection.",
  },
  {
    id: "woocommerce",
    title: "Woo-Commerce",
    description:
      "It's a powerful tool that helps your create your online store easily. It works with WordPress to let you sell products, take payments, and manage your business.",
  },
  {
    id: "laravel",
    title: "Laravel",
    description:
      "It is a powerful tool used to build custom websites and animations that are flexible, scalable and easy to manage. It offers high performance and better security.",
  },
  {
    id: "wordpress",
    title: "WordPress",
    description:
      "It is a user friendly platform that helps you create and manage your website with ease. It offers simple tools and features that make it easy for anyone.",
  },
  {
    id: "maintenance",
    title: "Maintenance",
    description:
      "Website maintenance is the process of keeping your website up-to-date, secure, and running smoothly. We offer services that ensure your site stays fresh and secure.",
  },
];

export default function WebDevExpertiseSection() {
  return (
    <section className="webdev-expertise-section" aria-labelledby="webdev-expertise-heading">
      <div className="webdev-expertise-container">
        <header className="webdev-expertise-header">
          <h2 id="webdev-expertise-heading" className="webdev-expertise-title">
            <span className="webdev-expertise-title-soft">Our Expertise In</span>
            <span className="webdev-expertise-title-strong">Website Design &amp; Development</span>
          </h2>
        </header>

        <div className="webdev-expertise-grid">
          {EXPERTISE_CARDS.map((card) => (
            <div key={card.id} className="webdev-expertise-card-shell">
              <article className="webdev-expertise-card">
                <h3 className="webdev-expertise-card-title">{card.title}</h3>
                <p className="webdev-expertise-card-desc">{card.description}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
