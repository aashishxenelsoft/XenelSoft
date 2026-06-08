import { notFound } from "next/navigation";
import BlogDetailPage from "@/src/sections/BlogDetailPage";
import { blogPosts, getBlogBySlug } from "@/src/data/blogPosts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return { title: "Blog | XenelSoft Technologies" };
  }

  return {
    title: `${post.title} | XenelSoft Technologies`,
    description: post.content.paragraphs[0],
  };
}

export default async function BlogDetailRoute({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return <BlogDetailPage post={post} />;
}
