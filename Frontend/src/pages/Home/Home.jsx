import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaSearch, FaChartLine, FaClock } from 'react-icons/fa';
import { motion } from 'framer-motion';
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter.jsx';
import NewsCard from '../../components/NewsCard/NewsCard.jsx';
import { useNews } from '../../hooks/useNewsQueries.js';

export const Home = () => {
  const { category } = useParams();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sort, setSort] = useState('latest');

  // Reset page when category or sort changes
  useEffect(() => {
    setPage(1);
  }, [category, sort]);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  // Fetch news list matching page, search, and sort options
  const {
    data: paginatedData,
    isLoading,
    isError,
    error,
  } = useNews({
    page,
    limit: 5,
    search: debouncedSearch,
    sort,
    category,
  });

  // Fetch top 5 trending articles
  const { data: trendingData } = useNews({
    page: 1,
    limit: 5,
    sort: 'views',
  });

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const articles = paginatedData?.articles || [];
  const totalPages = paginatedData?.totalPages || 0;
  const trendingArticles = trendingData?.articles || [];

  // Define featured hero article (the first one of the current list)
  const featuredArticle = page === 1 && !debouncedSearch && articles.length > 0 ? articles[0] : null;
  const feedArticles = featuredArticle ? articles.slice(1) : articles;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <CategoryFilter />

      {/* Hero Featured Article Section */}
      {featuredArticle && !isLoading && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="text-xs font-bold text-primary-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
            <FaClock /> FEATURED STORY
          </h2>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 flex flex-col md:flex-row transform hover:scale-[1.005] transition-transform duration-300">
            <div className="md:w-7/12 h-64 md:h-[380px] overflow-hidden">
              <img
                src={featuredArticle.imageUrl || featuredArticle.url}
                alt={featuredArticle.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80';
                }}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="md:w-5/12 p-6 md:p-8 flex flex-col justify-center">
              <span className="text-xs font-bold text-primary-500 bg-primary-50 border border-primary-100 rounded-full px-3 py-1 w-fit mb-3">
                {featuredArticle.category?.toUpperCase()}
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight leading-snug hover:text-primary-500 transition-colors mb-3">
                <Link to={`/news/${featuredArticle.slug || featuredArticle._id}`}>
                  {featuredArticle.title}
                </Link>
              </h1>
              <p className="text-xs text-slate-400 font-medium mb-3">
                By <strong className="text-slate-600">{featuredArticle.author}</strong> • {new Date(featuredArticle.publishedAt || featuredArticle.timestamp).toDateString()}
              </p>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light line-clamp-3 mb-6">
                {featuredArticle.shortDescription || featuredArticle.description}
              </p>
              <Link
                to={`/news/${featuredArticle.slug || featuredArticle._id}`}
                className="w-fit font-bold text-sm text-white bg-primary-500 hover:bg-primary-600 px-6 py-2.5 rounded-full shadow hover:shadow-md transition-all active:scale-95"
              >
                Read Full Story
              </Link>
            </div>
          </div>
        </motion.section>
      )}

      {/* Main Grid: Feed & Filters vs Trending Side Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Feed Columns */}
        <div className="lg:col-span-8">
          {/* Filters Top Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-slate-100">
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
              {category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Feed` : 'Latest Updates'}
            </h2>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              {/* Search Bar */}
              <div className="relative w-full sm:w-48">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <FaSearch className="w-3.5 h-3.5" />
                </span>
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="block w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none text-slate-800 transition-all"
                />
              </div>

              {/* Sorting Filter */}
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="block w-full pl-3 pr-8 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none text-slate-800 transition-all appearance-none cursor-pointer"
                >
                  <option value="latest">Latest</option>
                  <option value="oldest">Oldest</option>
                  <option value="views">Most Viewed</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>
          </div>

          {/* Skeletons on loading */}
          {isLoading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white border border-slate-100 rounded-xl p-4 md:p-5 animate-pulse">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
                    <div className="md:col-span-4 h-48 bg-slate-200 rounded-lg"></div>
                    <div className="md:col-span-8 space-y-3 py-1">
                      <div className="h-6 bg-slate-200 rounded w-3/4"></div>
                      <div className="h-4 bg-slate-200 rounded w-1/3"></div>
                      <div className="h-4 bg-slate-200 rounded w-full"></div>
                      <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-center text-rose-600 font-semibold text-sm">
              Error: {error?.message || 'Failed to load updates'}
            </div>
          ) : feedArticles.length === 0 ? (
            <div className="text-center py-10 text-slate-400 font-medium">
              No articles match your search or filter.
            </div>
          ) : (
            <div>
              {feedArticles.map((article, index) => (
                <motion.div
                  key={article._id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <NewsCard article={article} />
                </motion.div>
              ))}

              {/* Customized Tailwind Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-1.5 mt-8">
                  <button
                    onClick={() => handlePageChange(null, Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="p-2 text-sm font-semibold border rounded-lg bg-white text-slate-700 border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    Prev
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                    <button
                      key={pNum}
                      onClick={() => handlePageChange(null, pNum)}
                      className={`px-3 py-1.5 text-sm font-semibold border rounded-lg transition-all ${
                        page === pNum
                          ? 'bg-primary-500 text-white border-primary-500 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {pNum}
                    </button>
                  ))}
                  <button
                    onClick={() => handlePageChange(null, Math.min(totalPages, page + 1))}
                    disabled={page === totalPages}
                    className="p-2 text-sm font-semibold border rounded-lg bg-white text-slate-700 border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Sidebar: Trending Articles */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20">
            <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <FaChartLine className="text-rose-500" /> TRENDING NOW
            </h2>

            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-5 space-y-5">
              {trendingArticles.length === 0 ? (
                <p className="text-sm text-slate-400 font-medium">
                  No trending articles today.
                </p>
              ) : (
                trendingArticles.map((art, index) => (
                  <div
                    key={art._id}
                    className="flex gap-4 items-start group"
                  >
                    <span className="text-3xl font-extrabold text-slate-200 group-hover:text-primary-500 transition-colors select-none leading-none">
                      0{index + 1}
                    </span>
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-bold text-primary-500 tracking-wider uppercase">
                        {art.category}
                      </span>
                      <h3 className="text-sm font-bold text-slate-700 leading-snug group-hover:text-primary-500 transition-colors">
                        <Link to={`/news/${art.slug || art._id}`}>
                          {art.title}
                        </Link>
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        By {art.author} • {art.views || 0} views
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Home;
