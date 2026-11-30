import { notFound } from "next/navigation";
import BlogPost from "@/views/BlogPost";
import { BLOGS, getBlogBySlug } from "@/data";

const stripMarkup = (text) =>
  text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .trim();

function extractFaqs(content) {
  const faqs = [];
  for (let i = 0; i < content.length; i++) {
    const block = content[i];
    const next = content[i + 1];
    if (
      typeof block === "object" &&
      typeof block?.h3 === "string" &&
      block.h3.trim().endsWith("?") &&
      typeof next === "string"
    ) {
      faqs.push({ question: block.h3, answer: next });
    }
  }
  return faqs;
}

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOGS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }) {
  const post = getBlogBySlug(params.slug);
  if (!post) return {};

  const seoTitle = post.metaTitle || post.title;

  return {
    title: seoTitle,
    description: post.excerpt,
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      title: `${seoTitle} | Vedanta`,
      description: post.excerpt,
      url: `/blogs/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      images: [{ url: post.cover }],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: post.excerpt,
      images: [post.cover],
    },
  };
}

export default function Page({ params }) {
  const post = getBlogBySlug(params.slug);
  if (!post) notFound();

  const related = BLOGS.filter((b) => b.slug !== post.slug).slice(0, 3);
  const faqs = extractFaqs(post.content);

  return (
    <>
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map(({ question, answer }) => ({
                "@type": "Question",
                name: stripMarkup(question),
                acceptedAnswer: {
                  "@type": "Answer",
                  text: stripMarkup(answer),
                },
              })),
            }),
          }}
        />
      )}
      <BlogPost post={post} related={related} />
    </>
  );
}
