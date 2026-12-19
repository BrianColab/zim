import HomeSection from "./HomeSection";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";

const featuredPosts = blogPosts.slice(0, 3);

export default function BlogPreview() {
  return (
    <HomeSection tone="cream" eyebrow="Planning your move" title="Student Guides">
      <div className="grid gap-5 md:grid-cols-3">
        {featuredPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group overflow-hidden rounded-[8px] border border-black/[0.08] bg-white shadow-[0_1px_2px_rgba(8,18,28,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(8,18,28,0.12)]"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-zinc-100">
              <Image
                src={post.image}
                alt={post.cover?.alt ?? post.title}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-500 motion-safe:group-hover:scale-[1.04]"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#60710f]">{post.category}</p>
              <h3 className="mt-2 font-heading text-lg lg:text-xl font-extrabold leading-tight text-zinc-950">
                {post.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-zinc-600">
                {post.excerpt}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <Link
        href="/blog"
        className="mt-6 inline-flex rounded-[10px] bg-[#07111b] px-5 py-3 text-[13px] font-extrabold text-white transition hover:bg-[#142536]"
      >
        View all student guides
      </Link>
    </HomeSection>
  );
}
