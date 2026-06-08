import Image from "next/image";
import differenceIcon1 from "@/src/assets/homepage/difference_wordpress1.png";
import differenceIcon2 from "@/src/assets/homepage/difference_wordpress2.png";
import differenceIcon3 from "@/src/assets/homepage/difference_wordpress3.png";
import differenceIcon4 from "@/src/assets/homepage/difference_wordpress4.png";
import differenceIcon5 from "@/src/assets/homepage/difference_wordpress5.png";
import differenceIcon6 from "@/src/assets/homepage/difference_wordpress6.png";
import "./WordPressDifferenceSection.css";

const DIFFERENCE_CARDS = [
  {
    id: "plugins-development",
    icon: differenceIcon1,
    title: "WordPress Plugins Development",
    description:
      "It is about creating small software tools, called plugins, that add new features or improve the ones already on a WordPress website. These plugins help users customize their site without changing the main WordPress system. For example, they can add contact forms, connect social media, or improve SEO. The good thing is that users can select and install plugins that fit the users' needs with ease.",
  },
  {
    id: "upgradation-service",
    icon: differenceIcon2,
    title: "WordPress Upgradation Service",
    description:
      "It is the process of updating your current existing website to the latest version. This means your site is kept up-to-date & derives all the most recent features, security patches, and bug fixes. The new updates usually improve performance & increase the speed. Additionally, we will check compatibility to ensure your themes & plugins get along well in the new updated version without problems.",
  },
  {
    id: "customization",
    icon: differenceIcon3,
    title: "WordPress Customization",
    description:
      "This process involves modifying a WordPress theme to match your specific needs. We adjust fonts, update content, and set up plugins and features to improve your site's performance. Customizing the theme makes your site stand out from competitors and reflects your brand's identity. We can add or remove sections and rearrange the layout, making sure everything is easy for your visitors to explore.",
  },
  {
    id: "migration",
    icon: differenceIcon4,
    title: "WordPress Migration",
    description:
      "It is the process of moving the content & data of website from one place to another. This could be as easy as changing your hosting providers, changing domain name, or moving your site to a live server. When we handle WordPress migration, we first back up website's files & database so everything is safely stored. Then, we move these files to the new location and import them into the new installation.",
  },
  {
    id: "design",
    icon: differenceIcon5,
    title: "WordPress Design",
    description:
      "It is the process of building and managing a website using the WordPress platform. We choose this because it's user-friendly and offers a variety of themes and customizable options. With its easy-to-use interface, we can create a website that perfectly fits your needs. WordPress is highly popular for making website design and management simple and accessible for everyone.",
  },
  {
    id: "support-maintenance",
    icon: differenceIcon6,
    title: "WordPress Support And Maintenance",
    description:
      "Website maintenance means keeping your site working well and safe. We update WordPress, themes, and plugins to make sure everything stays current. We also run security scans to remove anything harmful, making your site safer. By improving the speed, we make the site faster for a better experience. We regularly check for security problems and fix them and make sure it's easy for everyone to use.",
  },
];

export default function WordPressDifferenceSection() {
  return (
    <section className="wordpress-difference-section" aria-labelledby="wordpress-difference-heading">
      <div className="wordpress-difference-container">
        <h2 id="wordpress-difference-heading" className="wordpress-difference-title">
          The Difference We Bring To The Industry
        </h2>
        <p className="wordpress-difference-lead">
          Partner with the best WordPress development company that makes a real difference with smart
          solutions &amp; delivers high-quality results.
        </p>

        <div className="wordpress-difference-grid">
          {DIFFERENCE_CARDS.map((card) => (
            <article key={card.id} className="wordpress-difference-card">
              <div className="wordpress-difference-card-head">
                <Image
                  src={card.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="wordpress-difference-card-icon"
                />
                <h3 className="wordpress-difference-card-title">{card.title}</h3>
              </div>
              <p className="wordpress-difference-card-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
