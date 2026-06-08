import Link from "next/link";
import { jobOpenings } from "@/src/data/jobOpenings";
import "./CareersSection.css";

function CareerCard({ job }) {
  return (
    <article className="career-card">
      <div className="career-card-surface">
        <div className="career-card-body">
          <h3 className="career-card-title">{job.title}</h3>
          <ul className="career-card-meta" role="list">
            <li>Location: {job.location}</li>
            <li>Salary: {job.salary}</li>
            <li>Experience: {job.experience}</li>
          </ul>
          <p className="career-card-description">{job.description}</p>
          <div className="career-card-footer">
            <Link href={`/career/${job.id}`} className="career-card-apply">
              <span className="career-card-apply-text">Apply Now</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CareersSection() {
  return (
    <section className="careers-section" aria-labelledby="careers-section-heading">
      <div className="careers-section-inner">
        <header className="careers-section-header">
          <nav className="careers-breadcrumb" aria-label="Breadcrumb">
            <Link href="/" className="careers-breadcrumb-link">
              Home
            </Link>
            <span className="careers-breadcrumb-separator" aria-hidden="true">
              &gt;
            </span>
            <span className="careers-breadcrumb-current">Careers</span>
          </nav>
          <h2 id="careers-section-heading" className="careers-section-title">
            Careers
          </h2>
        </header>
        <div className="careers-grid">
          {jobOpenings.map((job) => (
            <CareerCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}
