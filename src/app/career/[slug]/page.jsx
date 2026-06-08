import { notFound } from "next/navigation";
import CareerDetailPage from "@/src/sections/CareerDetailPage";
import { getJobBySlug, jobOpenings } from "@/src/data/jobOpenings";

export function generateStaticParams() {
  return jobOpenings.map((job) => ({ slug: job.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    return { title: "Career | XenelSoft Technologies" };
  }

  return {
    title: `${job.title} | Careers | XenelSoft Technologies`,
    description: job.description,
  };
}

export default async function CareerDetailRoute({ params }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  return <CareerDetailPage job={job} />;
}
