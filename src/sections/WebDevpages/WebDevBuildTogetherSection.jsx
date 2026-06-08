import Image from "next/image";
import Button from "@/src/components/button";
import buildTogetherBg from "@/src/assets/homepage/build_together.png";
import "./WebDevBuildTogetherSection.css";

export default function WebDevBuildTogetherSection({ variant = "default" }) {
  const isDark = variant === "dark";

  return (
    <section
      className={`webdev-build-together-section${isDark ? " webdev-build-together-section--dark" : ""}`}
      aria-labelledby="webdev-build-together-heading"
    >
      {!isDark ? (
        <Image
          src={buildTogetherBg}
          alt=""
          fill
          priority={false}
          sizes="100vw"
          className="webdev-build-together-bg"
        />
      ) : null}

      <div className="webdev-build-together-container">
        <h2 id="webdev-build-together-heading" className="webdev-build-together-title">
          Let&apos;s Build Something Amazing Together
        </h2>
        <p className="webdev-build-together-subtitle">
          No matter the challenge, we&apos;re here with a solution designed just for you.
        </p>
        <Button
          text="Talk to Expert"
          href="/contact-us"
          className="webdev-build-together-btn-wrap"
        />
      </div>
    </section>
  );
}
