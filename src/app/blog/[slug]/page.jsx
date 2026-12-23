import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import blogPosts from "@/blog-data.json";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found | Eyasin Arafat",
    };
  }

  return {
    title: `${post.title} | Eyasin Arafat`,
    description: post.excerpt,
  };
}

const BlogDetailPage = async ({ params }) => {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <section className="w-[92%] max-w-7xl mx-auto my-10 rounded-3xl p-6 md:p-10 bg-gradient-to-br from-pink-100 via-slate-100 dark:from-black dark:via-slate-800 transition-colors duration-500">
      <div className="max-w-3xl mx-auto">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
          Back to Blog
        </Link>

        {/* Article Card */}
        <article className="bg-white dark:bg-black rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 p-6 sm:p-8 md:p-10">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-xs font-semibold text-red-500 dark:text-red-400 bg-red-500/10 px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight mb-4">
            {post.title}
          </h1>

          {/* Intro */}
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed pb-6 mb-6 border-b border-gray-100 dark:border-white/10">
            {post.excerpt}
          </p>

          {/* Body */}
          <div className="space-y-5">
            {post.content.map((block, index) => {
              if (block.type === "heading") {
                return (
                  <h2
                    key={index}
                    className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-orange-500 pt-3"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "code") {
                return (
                  <pre
                    key={index}
                    className="overflow-x-auto rounded-xl bg-slate-900 text-slate-100 p-4 sm:p-5 text-xs sm:text-sm leading-relaxed border border-slate-800"
                  >
                    <code>{block.text}</code>
                  </pre>
                );
              }

              if (block.type === "image") {
                return (
                  <figure key={index} className="my-6">
                    <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5">
                      <img
                        src={block.src}
                        alt={block.alt}
                        className="w-full h-auto object-cover"
                        loading="lazy"
                      />
                    </div>
                    {block.caption && (
                      <figcaption className="mt-2 text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              return (
                <p
                  key={index}
                  className="text-gray-700 dark:text-gray-300 text-base leading-relaxed"
                >
                  {block.text}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-gray-100 dark:border-white/10">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-white/5"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Author Footer */}
          <div className="mt-8 p-5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400">
                Written by
              </p>
              <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {post.author}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {post.authorRole}
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Get in Touch
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
};

export default BlogDetailPage;


