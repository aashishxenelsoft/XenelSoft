import Link from "next/link";
import "./FutureLaunchSection.css";

export default function FutureLaunchSection() {
  return (
    <section className="future-launch-section" aria-labelledby="future-launch-heading">
      <div className="future-launch-container">
        <h2 id="future-launch-heading" className="future-launch-title">
          <span className="future-launch-title-white">The Future Doesn&apos;t Wait.</span>{" "}
          <span className="future-launch-title-red">Neither Should You.</span>
        </h2>
        <p className="future-launch-subtitle">
          This Isn&apos;t The End — It&apos;s Your Launch Point Into AI-Powered Growth.
        </p>

        <div className="future-launch-actions">
          <Link href="#" className="future-launch-btn future-launch-btn--demo">
            <span className="future-launch-btn-shine future-launch-btn-shine--left" aria-hidden="true" />
            <span className="future-launch-btn-shine future-launch-btn-shine--right" aria-hidden="true" />
            <span className="future-launch-btn-gloss" aria-hidden="true" />
            <span className="future-launch-btn-label">Book A Demo</span>
            <span className="future-launch-btn-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="#" className="future-launch-btn future-launch-btn--build">
            Build AI
            <span className="future-launch-btn-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
