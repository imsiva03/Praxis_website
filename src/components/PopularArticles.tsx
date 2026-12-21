import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Calendar, X } from 'lucide-react';
import { ArticleItem, POPULAR_ARTICLES } from '../data/brandAndNav';
import { useDialogControl } from '../hooks/useDialogControl';
import { RoyalImage } from './RoyalImage';

export const PopularArticles: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const articleDialogRef = useDialogControl(Boolean(activeArticle), () =>
    setActiveArticle(null)
  );

  return (
    <section
      id="popular-articles"
      className="section section--ivory"
      aria-labelledby="popular-articles-heading"
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
          data-reveal="up"
        >
          <div style={{ maxWidth: '640px' }}>
            <span className="eyebrow">Field Notes • Editorial Journal</span>
            <h2
              id="popular-articles-heading"
              className="display-h2"
              style={{ marginTop: '0.85rem', marginBottom: '0.75rem' }}
            >
              Popular <em>Articles</em>
            </h2>
            <p className="lead-copy">
              Destination guides, safari field notes, and firsthand pilgrimage reflections written by
              Praxis Holidays.
            </p>
          </div>

          <a
            href="https://praxisholidays.com/blogs/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-dark"
          >
            View all Articles
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="articles-editorial-grid">
          {POPULAR_ARTICLES.map((article, idx) => (
            <article
              key={article.id}
              className={`article-card ${idx === 0 ? 'article-card--lead' : ''}`}
              data-reveal="up"
            >
              <div className="article-card__media">
                <RoyalImage
                  src={article.image}
                  fallbackSrc={article.fallbackImage}
                  alt={article.imageAlt}
                  lazy
                />
              </div>

              <div className="article-card__body">
                <div className="article-card__meta">
                  <a
                    href={article.categoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {article.category}
                  </a>
                  <span aria-hidden="true">•</span>
                  <span>{article.publishedDate}</span>
                </div>

                <h3 className="article-card__title">{article.title}</h3>

                <p className="article-card__excerpt">{article.excerpt}</p>

                {idx === 0 && (
                  <div className="article-lead-highlights">
                    <span className="article-lead-highlights__label">
                      Inside This Guide • 4 Min Read
                    </span>
                    <div className="article-lead-highlights__tags">
                      <span>Burj Khalifa Sunset</span>
                      <span>Golden Desert Safari</span>
                      <span>Dining Under the Stars</span>
                      <span>Cultural Heritage</span>
                    </div>
                  </div>
                )}

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '0.9rem',
                    borderTop: 'var(--border-ivory)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <span style={{ fontSize: '0.8125rem', color: 'var(--charcoal-muted)' }}>
                    By {article.author}
                  </span>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn btn--outline-dark"
                      style={{ minHeight: '38px', padding: '0.35rem 0.85rem', fontSize: '0.8125rem' }}
                      onClick={() => setActiveArticle(article)}
                    >
                      <BookOpen size={14} />
                      Preview
                    </button>
                    <a
                      href={article.readMoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--navy"
                      style={{ minHeight: '38px', padding: '0.35rem 0.95rem', fontSize: '0.8125rem' }}
                    >
                      Read More
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Quick Reader Dialog */}
      <dialog
        ref={articleDialogRef}
        className="royal-dialog"
        aria-modal="true"
        aria-label={activeArticle?.title ?? 'Article Preview'}
      >
        {activeArticle && (
          <div className="dialog-surface">
            <div className="dialog-head">
              <div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                  }}
                >
                  {activeArticle.category} • {activeArticle.publishedDate}
                </span>
                <h1
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.2rem, 1rem + 0.8vw, 1.55rem)',
                    fontWeight: 500,
                    marginTop: '0.2rem',
                  }}
                >
                  {activeArticle.title}
                </h1>
              </div>
              <button
                type="button"
                className="dialog-close-btn"
                aria-label="Close article preview"
                onClick={() => setActiveArticle(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="dialog-body">
              <div
                style={{
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  aspectRatio: '16 / 9',
                  marginBottom: '1.25rem',
                }}
              >
                <RoyalImage
                  src={activeArticle.image}
                  fallbackSrc={activeArticle.fallbackImage}
                  alt={activeArticle.imageAlt}
                  lazy={false}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  fontSize: '0.875rem',
                  color: 'var(--charcoal-muted)',
                  marginBottom: '1rem',
                }}
              >
                <Calendar size={15} />
                <span>
                  Published on {activeArticle.publishedDate} by {activeArticle.author}
                </span>
              </div>

              <p
                style={{
                  fontSize: '1.0625rem',
                  lineHeight: 1.72,
                  color: 'var(--charcoal)',
                  marginBottom: '1.5rem',
                }}
              >
                {activeArticle.excerpt}
              </p>

              <a
                href={activeArticle.readMoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--navy"
              >
                Read Full Story on Praxis Holidays
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
