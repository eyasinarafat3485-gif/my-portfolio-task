import React from "react";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import blogPosts from "@/blog-data.json";

export const metadata = {
  title: "Blog | Eyasin Arafat",
  description:
    "Notes and articles on full-stack development, MERN Stack, PostgreSQL, and lessons learned building real-world web apps.",
};

const BlogPage = () => {
  return (
    <section className="w-[92%] max-w-7xl mx-auto my-10 rounded-3xl p-6 md:p-10 bg-gradient-to-br from-pink-100 via-slate-100 dark:from-black dark:via-slate-800 transition-colors duration-500">
      {/* Header */}
      <div className="mb-10">
        <p className="text-[15px] font-bold tracking-widest uppercase text-gray-800 dark:text-orange-500">
          Blog
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mt-2">
          Notes &amp; <span className="text-red-500">Articles</span>
        </h1>
        <p className="text-gray-600 dark:text-white/65 mt-3 max-w-2xl text-base sm:text-lg leading-relaxed">
          Honest write-ups from my day-to-day work with React, Next.js, Node.js,
          MongoDB, and PostgreSQL — things I learned the hard way so you don&apos;t
          have to.
        </p>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col justify-between bg-white dark:bg-black rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 hover:border-red-500 dark:hover:border-red-500 p-6 transition-all duration-300 hover:shadow-md md:col-span-2 lg:col-span-2"
          >
            <div>
              {/* Category & Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-xs font-semibold text-red-500 dark:text-red-400 bg-red-500/10 px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors leading-snug mb-3">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              {/* Excerpt */}
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed mb-5">
                {post.excerpt}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Read More Link */}
            <div className="pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
              <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">
                By{" "}
                <span className="text-slate-800 dark:text-orange-500 font-semibold">
                  {post.author}
                </span>
              </span>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 transition-colors group/link"
              >
                Read More
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
              </Link>
            </div>
          </article>
        ))}

        {/* Coming Soon Card */}
        <div className="flex flex-col justify-center bg-white/60 dark:bg-black/40 rounded-2xl border border-dashed border-gray-300 dark:border-white/15 p-6 text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-orange-500 mb-2">
            Up Next
          </p>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
            More posts on the way
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            Currently drafting notes on REST API validation, indexing basics in
            PostgreSQL, and lessons from Next.js App Router projects.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BlogPage;
