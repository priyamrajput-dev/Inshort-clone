import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaEye, FaCalendarAlt, FaUser } from 'react-icons/fa';
import axios from 'axios';
import Loader from '../../components/Loader/Loader.jsx';
import { useArticle } from '../../hooks/useNewsQueries.js';
import { renderTipTapContent } from '../../components/TipTapEditor/TipTapEditor.jsx';

export const NewsDetails = () => {
  const { idOrSlug } = useParams();
  const { data: article, isLoading, isError, error } = useArticle(idOrSlug);

  // SEO & View Tracking effect
  useEffect(() => {
    if (article) {
      const id = article._id;

      // 1. Dynamic SEO Headers Injection
      document.title = `${article.title} | Inshorts Clone`;
      
      // Update meta description
      let metaDesc = document.querySelector('meta[name="description"]');
      const shortDesc = article.shortDescription || '';
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', shortDesc);

      // Open Graph Tags
      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (!ogTitle) {
        ogTitle = document.createElement('meta');
        ogTitle.setAttribute('property', 'og:title');
        document.head.appendChild(ogTitle);
      }
      ogTitle.setAttribute('content', article.title);

      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (!ogDesc) {
        ogDesc = document.createElement('meta');
        ogDesc.setAttribute('property', 'og:description');
        document.head.appendChild(ogDesc);
      }
      ogDesc.setAttribute('content', shortDesc);

      let ogImg = document.querySelector('meta[property="og:image"]');
      if (!ogImg) {
        ogImg = document.createElement('meta');
        ogImg.setAttribute('property', 'og:image');
        document.head.appendChild(ogImg);
      }
      ogImg.setAttribute('content', article.imageUrl || article.url || '');

      // Canonical URL
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', window.location.href);

      // 2. View Tracking with Duplicate Prevention (SessionStorage)
      const sessionViewedKey = `viewed_${id}`;
      const hasViewedInSession = sessionStorage.getItem(sessionViewedKey);
      
      if (!hasViewedInSession) {
        axios.patch(`http://localhost:8001/news/${id}/view`)
          .then(() => {
            sessionStorage.setItem(sessionViewedKey, 'true');
          })
          .catch((err) => {
            console.error("Failed to track view count", err);
          });
      }
    }

    return () => {
      // Restore default title on unmount
      document.title = 'Inshorts Clone | Modern News';
    };
  }, [article]);

  if (isLoading) return <Loader />;

  if (isError) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-bold text-rose-600 mb-2">Error loading article</h2>
        <p className="text-slate-400 mb-6">{error.message}</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 border border-slate-200 hover:bg-slate-50 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
        >
          <FaArrowLeft /> Back to Home
        </Link>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Article not found</h2>
        <Link
          to="/"
          className="inline-flex items-center gap-2 border border-slate-200 hover:bg-slate-50 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
        >
          <FaArrowLeft /> Back to Home
        </Link>
      </div>
    );
  }

  const imageUrl = article.imageUrl || article.url;
  const sourceUrl = article.sourceUrl || article.link;
  const publishedDate = article.publishedAt || article.timestamp;
  const publisherName = article.publisher || 'Source';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors mb-6 text-slate-600"
      >
        <FaArrowLeft className="w-3.5 h-3.5" /> Back to News
      </Link>

      {/* Main Container Card */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 md:p-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight leading-tight">
          {article.title}
        </h1>

        {/* Meta Stats Row */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 font-semibold border-b border-slate-100 py-4 my-5">
          <div className="flex items-center gap-1.5">
            <FaUser className="w-3.5 h-3.5" />
            <span>By {article.author}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FaCalendarAlt className="w-3.5 h-3.5" />
            <span>{new Date(publishedDate).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FaEye className="w-3.5 h-3.5" />
            <span>{article.views || 0} views</span>
          </div>
          <span className="ml-auto text-xs font-extrabold bg-primary-50 text-primary-500 border border-primary-100 px-3 py-1 rounded-full uppercase">
            {article.category}
          </span>
        </div>

        {/* Article Image Banner */}
        {imageUrl && (
          <div className="my-6 rounded-xl overflow-hidden shadow-sm max-h-[450px]">
            <img
              src={imageUrl}
              alt={article.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80';
              }}
              className="w-full h-full object-cover max-h-[450px]"
            />
          </div>
        )}

        {/* Content Render Area */}
        <div className="mt-6">
          {renderTipTapContent(article.content)}
        </div>

        {/* Source Footer block */}
        {sourceUrl && (
          <div className="border-t border-slate-100 mt-8 pt-6">
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Want to read the full coverage? Learn more at{' '}
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-500 hover:text-primary-600 font-bold hover:underline"
              >
                {publisherName}
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsDetails;
