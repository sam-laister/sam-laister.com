import { Link, useParams } from 'react-router';
import { formatDate, getPost, posts, projectMembers, seriesNav } from '../lib/posts';
import CategoryBadge from '../components/CategoryBadge';
import ProtectedBody from '../components/ProtectedBody';
import NotFound from './NotFound';

export default function PostPage() {
  const { slug = '' } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  // posts are newest first, so "newer" is the one before
  const i = posts.indexOf(post);
  const newer = posts[i - 1], older = posts[i + 1];

  // project hubs list their parts; member posts get series navigation instead of the global one
  const series = seriesNav(post);
  const parts = post.category === 'project' ? projectMembers(post.slug) : [];

  return (
    <article className="page post">
      <Link to="/blog/" className="back">← Writing</Link>
      <header className="post-head">
        <div className="post-meta">
          <CategoryBadge category={post.category} />
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readingTime} min read</span>
          {post.protected && <span className="lock">🔒 private</span>}
          {post.draft && <span className="draft">draft</span>}
        </div>
        <h1>{post.title}</h1>
        <p className="lede">{post.summary}</p>
      </header>

      {series && series.hub && (
        <p className="part-of">
          Part {series.index + 1} of {series.members.length} in{' '}
          <Link to={`/blog/${series.hub.slug}/`}>{series.hub.title}</Link>
        </p>
      )}

      {post.cipher ? (
        <ProtectedBody key={post.slug} slug={post.slug} cipher={post.cipher} />
      ) : (
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      )}

      {parts.length > 0 && (
        <section className="project-parts" aria-labelledby="project-parts">
          <h2 id="project-parts" className="label">Parts</h2>
          <ol className="entries">
            {parts.map((part, idx) => (
              <li key={part.slug}>
                <Link to={`/blog/${part.slug}/`}>
                  {part.order ?? idx + 1}. {part.title}
                </Link>
                <time dateTime={part.date}>{formatDate(part.date, 'short')}</time>
              </li>
            ))}
          </ol>
        </section>
      )}

      {post.tags.length > 0 && (
        <ul className="tags" aria-label="Tags">
          {post.tags.map(t => (
            <li key={t}><Link to={`/blog/?tag=${encodeURIComponent(t)}`}>#{t}</Link></li>
          ))}
        </ul>
      )}

      {series ? (
        <nav className="post-nav" aria-label="More parts">
          {series.prev ? (
            <Link to={`/blog/${series.prev.slug}/`}>
              <span className="label">← Previous part</span>
              {series.prev.title}
            </Link>
          ) : <span />}
          {series.next ? (
            <Link to={`/blog/${series.next.slug}/`} className="right">
              <span className="label">Next part →</span>
              {series.next.title}
            </Link>
          ) : <span />}
        </nav>
      ) : (
        <nav className="post-nav" aria-label="More posts">
          {older ? (
            <Link to={`/blog/${older.slug}/`}>
              <span className="label">← Older</span>
              {older.title}
            </Link>
          ) : <span />}
          {newer && (
            <Link to={`/blog/${newer.slug}/`} className="right">
              <span className="label">Newer →</span>
              {newer.title}
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
