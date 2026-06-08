import Image from "next/image";
import "./WorldwidePresenceSection.css";
import indiaImage from "@/src/assets/homepage/india.png";
import singaporeImage from "@/src/assets/homepage/singapore.png";
import unitedKingdomImage from "@/src/assets/homepage/united_kingdom.png";
import canadaImage from "@/src/assets/homepage/canada.png";
import locationIcon from "@/src/assets/homepage/location.png";
import phoneIcon from "@/src/assets/homepage/phone.png";

const officeLocations = [
  {
    id: "india",
    country: "INDIA",
    image: indiaImage,
    officeLabel: "Corporate Office :",
    address: "B-79, First floor, Sector-63, Noida-201301, India.",
    phones: [
      { text: "+91-9319255992 (sales)", href: "tel:+919319255992" },
      { text: "+91-8448743765 (HR)", href: "tel:+918448743765" },
    ],
  },
  {
    id: "singapore",
    country: "SINGAPORE",
    image: singaporeImage,
    officeLabel: "Office :",
    address: "11 Woodlands Close, #03-35 Woodlands 11, Singapore (737853)",
    phones: [{ text: "+ 65 3 1071233", href: "tel:+6531071233" }],
  },
  {
    id: "united-kingdom",
    country: "UNITED KINGDOM",
    image: unitedKingdomImage,
    officeLabel: "Office :",
    address: "70 Manning Road, BS4 1FL, Bristol, United Kingdom",
    phones: [{ text: "+44 7587 302086", href: "tel:+447587302086" }],
  },
  {
    id: "canada",
    country: "CANADA",
    image: canadaImage,
    officeLabel: "Office :",
    address: "4380 South Service Road Unit 14 Burlington ON",
    phones: [{ text: "+1 646 868 2335", href: "tel:+16468682335" }],
  },
];

function DetailIcon({ src, className }) {
  return (
    <Image
      src={src}
      alt=""
      width={16}
      height={16}
      className={className}
      aria-hidden
    />
  );
}

export default function WorldwidePresenceSection() {
  return (
    <section className="worldwide-presence-section" aria-labelledby="worldwide-presence-heading">
      <div className="worldwide-presence-container">
        <header className="worldwide-presence-header">
          <h2 id="worldwide-presence-heading" className="worldwide-presence-title">
            <span className="worldwide-presence-title-soft">XenelSoft</span>{" "}
            <span className="worldwide-presence-title-accent">Worldwide Presence</span>
          </h2>
          <p className="worldwide-presence-lead">
            As a leading digital solutions company, Xenelsoft operates globally, delivering services
            from multiple locations around the world.
          </p>
        </header>

        <div className="worldwide-presence-grid">
          {officeLocations.map((office) => (
            <article key={office.id} className="worldwide-presence-card">
              <div className="worldwide-presence-card-media">
                <img
                  src={typeof office.image === "string" ? office.image : office.image.src}
                  alt=""
                  className="worldwide-presence-card-image"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="worldwide-presence-card-body">
                <h3 className="worldwide-presence-country">{office.country}</h3>

                <div className="worldwide-presence-detail">
                  <DetailIcon src={locationIcon} className="worldwide-presence-detail-icon" />
                  <p className="worldwide-presence-detail-text">
                    <span className="worldwide-presence-label">{office.officeLabel}</span>{" "}
                    {office.address}
                  </p>
                </div>

                {office.phones.map((phone) => (
                  <div key={phone.text} className="worldwide-presence-detail">
                    <DetailIcon src={phoneIcon} className="worldwide-presence-detail-icon" />
                    <a href={phone.href} className="worldwide-presence-phone-link">
                      {phone.text}
                    </a>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
