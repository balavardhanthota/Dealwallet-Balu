'use client';

import { ArrowLeft, Clock, User } from 'lucide-react';
import blogData from '../data/blog.json';
import { DealCard } from '../components/DealCard';
import { StateFeedback } from '../components/StateFeedback';
import type { BlogArticle } from '../types/deal';
import { getDealBySlug } from '../utils/dealEngine';

interface BlogDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

const ALL_ARTICLES = blogData as BlogArticle[];

export function BlogDetailPage({ slug, onNavigate }: BlogDetailPageProps) {
  const article = ALL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="container" style={{ paddingTop: '32px' }}>
        <StateFeedback
          kind="error"
          title="Article not found"
          description="Browse all DealWallet shopping guides."
          actionLabel="Back to Blog"
          onAction={() => onNavigate('/blog')}
        />
      </div>
    );
  }

  const relatedDeals = article.relatedDealSlugs
    .map((s) => getDealBySlug(s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <div className="container" style={{ paddingTop: '24px', maxWidth: '920px' }}>
      <button type="button" className="btn-quiet" onClick={() => onNavigate('/blog')} style={{ marginBottom: '16px' }}>
        <ArrowLeft size={16} aria-hidden="true" />
        All articles
      </button>

      <article className="gloss-surface" style={{ padding: 'clamp(22px, 4vw, 42px)', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginBottom: '12px', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
          <span style={{ fontWeight: 800, color: 'var(--ink-accent)' }}>{article.category}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <User size={14} aria-hidden="true" />
            {article.author} ({article.authorRole})
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <Clock size={14} aria-hidden="true" />
            {article.publishedDate} · {article.readTime}
          </span>
        </div>

        <h1 style={{ margin: '0 0 18px', fontSize: 'clamp(1.65rem, 3.2vw, 2.4rem)', lineHeight: 1.2 }}>
          {article.title}
        </h1>

        <img
          src={article.coverImage}
          alt={article.title}
          width={960}
          height={480}
          style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 'var(--radius-lg)', marginBottom: '22px' }}
        />

        {/* Table of Contents */}
        <nav aria-label="Table of contents" style={{ padding: '14px 18px', borderRadius: 'var(--radius-md)', background: 'var(--bg-tint)', marginBottom: '24px' }}>
          <div style={{ fontWeight: 800, fontSize: '0.9rem', marginBottom: '8px' }}>In this guide</div>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '6px' }}>
            {article.sections.map((sec) => (
              <li key={sec.id}>
                <a href={`#${sec.id}`}>{sec.heading}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ display: 'grid', gap: '20px' }}>
          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id}>
              <h2 style={{ margin: '0 0 8px', fontSize: '1.3rem' }}>{sec.heading}</h2>
              <p style={{ margin: 0, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>{sec.body}</p>
            </section>
          ))}
        </div>
      </article>

      {relatedDeals.length > 0 && (
        <section>
          <h2 style={{ margin: '0 0 14px', fontSize: '1.35rem' }}>Mentioned Live Deals</h2>
          <div className="deals-grid">
            {relatedDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} onNavigate={onNavigate} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
