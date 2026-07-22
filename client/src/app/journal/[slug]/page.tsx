import { ARTICLES } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Link from "next/link";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  return {
    title: article ? `${article.title} | Visionary Journal` : "Article Not Found",
    description: article?.excerpt,
  };
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) notFound();

  const related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <article className="min-h-screen bg-[#091421] pt-32 pb-24">
      {/* Header Container */}
      <div className="max-w-4xl mx-auto px-5 md:px-8 space-y-8">
        <nav className="flex items-center gap-2 text-[13px] text-[#bec9c2]">
          <Link href="/" className="hover:text-[#8bd6b6] transition-colors">Home</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link href="/journal" className="hover:text-[#8bd6b6] transition-colors">Journal</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-[#8bd6b6] font-semibold">{article.category}</span>
        </nav>

        <div className="space-y-4">
          <div className="flex items-center gap-3 text-[13px] text-[#8bd6b6] font-semibold tracking-wider uppercase">
            <span>{article.category}</span>
            <span>•</span>
            <span>{article.readTime}</span>
            <span>•</span>
            <span className="text-[#bec9c2] font-normal">{article.date}</span>
          </div>

          <h1 className="text-[40px] md:text-[56px] font-bold text-[#d9e3f6] leading-[1.15] tracking-tight">
            {article.title}
          </h1>

          <p className="text-[20px] text-[#bec9c2] leading-relaxed">
            {article.subtitle}
          </p>
        </div>

        {/* Author Bio Card */}
        <div className="glass-card rounded-2xl p-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-[#8bd6b6]">
              <img src={article.author.avatar} alt={article.author.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-[16px] font-semibold text-[#d9e3f6]">{article.author.name}</p>
              <p className="text-[13px] text-[#bec9c2]">{article.author.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button aria-label="Share article" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-[#bec9c2] hover:text-[#8bd6b6] transition-colors">
              <span className="material-symbols-outlined text-[18px]">share</span>
            </button>
            <button aria-label="Bookmark" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-[#bec9c2] hover:text-[#8bd6b6] transition-colors">
              <span className="material-symbols-outlined text-[18px]">bookmark</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      <div className="max-w-5xl mx-auto px-5 md:px-8 my-12">
        <div className="glass-panel rounded-3xl overflow-hidden aspect-[16/9] relative">
          <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Body Content */}
      <div className="max-w-3xl mx-auto px-5 md:px-8 space-y-8 text-[18px] text-[#bec9c2] leading-[1.8]">
        {article.content ? (
          article.content.map((paragraph, i) => (
            <p key={i} className={i === 0 ? "first-letter:text-[56px] first-letter:font-bold first-letter:text-[#8bd6b6] first-letter:float-left first-letter:mr-3 first-letter:leading-none" : ""}>
              {paragraph}
            </p>
          ))
        ) : (
          <p>{article.excerpt}</p>
        )}

        {/* Pull Quote */}
        <div className="glass-card my-12 p-8 md:p-12 rounded-2xl border-l-4 border-l-[#8bd6b6] relative">
          <span className="material-symbols-outlined text-[#8bd6b6] text-[40px] mb-4 block icon-filled">
            format_quote
          </span>
          <p className="text-[22px] md:text-[26px] font-medium text-[#d9e3f6] italic leading-snug">
            &ldquo;When optical engineering aligns with raw design integrity, an object ceases to be an accessory and becomes an essential sensory layer.&rdquo;
          </p>
        </div>

        <p>
          As display densities reach retina-level clarity, optical frames must advance at an equal pace.
          Every Visionary frame continues to push the frontier of technical eyewear design.
        </p>
      </div>

      {/* Related Articles */}
      <div className="max-w-5xl mx-auto px-5 md:px-8 mt-24 pt-16 border-t border-[#3f4944]/30 space-y-8">
        <h2 className="text-[32px] font-semibold text-[#d9e3f6]">Related Journal Entries</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {related.map((rel) => (
            <Link key={rel.id} href={`/journal/${rel.slug}`} className="group block">
              <div className="glass-card rounded-2xl p-6 space-y-4 hover:-translate-y-1 transition-all">
                <span className="text-[12px] font-semibold text-[#8bd6b6] uppercase tracking-wider">{rel.category}</span>
                <h3 className="text-[22px] font-semibold text-[#d9e3f6] group-hover:text-[#8bd6b6] transition-colors leading-snug">{rel.title}</h3>
                <p className="text-[14px] text-[#bec9c2] line-clamp-2">{rel.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
