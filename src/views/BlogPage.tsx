'use client';

import { useState } from 'react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import blogData from '../data/blog.json';
import type { BlogArticle } from '../types/deal';

interface BlogPageProps {
  onNavigate: (path: string) => void;
}

const ALL_ARTICLES = blogData as BlogArticle[];

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [category, setCategory] = useState('All');
  const categories = ['All', ...Array.from(new Set(ALL_ARTICLES.map((a) => a.category)))];
  const filtered = ALL_ARTICLES.filter((a) => category === 'All' || a.category === category);

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      <section className="gloss-surface" style={{ padding: 'clamp(22px, 3.5vw, 36px)', marginBottom: '26px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--ink-accent)', fontWeight: 800, fontSize: '0.85rem', marginBottom: '8px' }}>
          <BookOpen size={16} aria-hidden="true" />
          <span>DealWallet Editorial</span>
        </div>
        <h1 style={{ margin: '0 0 8px', fontSize: 'clamp(1.6rem, 3vw, 2.25rem)' }}>
          Smart Shopping Guides &amp; Price Intelligence
        </h1>
        <p style={{ margin: '0 0 16px', color: 'var(--ink-secondary)', maxWidth: '60ch' }}>
          Practical buying guides, credit card break-even math, and verified seasonal price analyses for Indian shoppers.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={category === cat ? 'btn-primary' : 'btn-quiet'}
              style={{ minHeight: '38px', padding: '5px 14px', fontSize: '0.86rem' }}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <div className="stores-grid">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="gloss-card reveal-on-scroll"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div>
              <a
                href={`/blog/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${article.slug}`);
                }}
                style={{ display: 'block', height: '175px', overflow: 'hidden' }}
              >
                <img
                  src={article.coverImage}
                  alt={article.title}
                  width={480}
                  height={175}
                  style={{ width: '100%', height: '175px', objectFit: 'cover' }}
                />
              </a>
              <div style={{ padding: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 800, color: 'var(--ink-accent)' }}>{article.category}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={13} aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
                <h2 style={{ margin: '0 0 8px', fontSize: '1.15rem', lineHeight: 1.3 }}>
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${article.slug}`);
                    }}
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {article.title}
                  </a>
                </h2>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>{article.excerpt}</p>
              </div>
            </div>

            <div style={{ padding: '0 18px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                By {article.author} · {article.publishedDate}
              </span>
              <a
                href={`/blog/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${article.slug}`);
                }}
                className="btn-primary"
                style={{ minHeight: '40px', padding: '6px 14px', fontSize: '0.86rem' }}
              >
                Read
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
