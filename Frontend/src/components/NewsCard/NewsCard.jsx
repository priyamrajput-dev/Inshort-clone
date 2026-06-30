import React from 'react';
import { Link } from 'react-router-dom';

export const NewsCard = ({ article }) => {
  const imageUrl = article.imageUrl || article.url;
  const shortDesc = article.shortDescription || article.description;
  const sourceUrl = article.sourceUrl || article.link;
  const publishedDate = article.publishedAt || article.timestamp;
  const publisherName = article.publisher || 'Source';

  // Navigate to slug if present, otherwise _id
  const detailLink = `/news/${article.slug || article._id}`;

  return (
    <article className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-6 hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 p-4 md:p-5">
        {/* Left Side: Thumbnail Image */}
        <div className="md:col-span-4 h-56 md:h-full min-h-[220px] rounded-lg overflow-hidden relative">
          <img
            src={imageUrl}
            alt={article.title}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80';
            }}
            className="w-100 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Right Side: Article Meta & Summary */}
        <div className="md:col-span-8 flex flex-col justify-between py-1">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight leading-snug hover:text-primary-500 transition-colors mb-2">
              <Link to={detailLink}>{article.title}</Link>
            </h2>

            <div className="text-xs text-slate-400 font-medium mb-3 flex flex-wrap gap-x-2 items-center">
              <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">short</span>
              <span>by {article.author}</span>
              <span className="text-slate-300">•</span>
              <span>{new Date(publishedDate).toDateString()}</span>
            </div>

            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light line-clamp-3 mb-4">
              {shortDesc}
            </p>
          </div>

          <div className="text-xs md:text-sm text-slate-500 font-medium border-t border-slate-50 pt-3 mt-auto">
            read more at{' '}
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-500 hover:text-primary-600 font-bold hover:underline"
            >
              {publisherName}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;
