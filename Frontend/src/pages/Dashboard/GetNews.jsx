import React from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Loader from '../../components/Loader/Loader.jsx';
import { useAllNews } from '../../hooks/useNewsQueries.js';
import { useDeleteNews } from '../../hooks/useNewsMutations.js';

export const GetNews = () => {
  const { data: newsList, isLoading, isError, error } = useAllNews();
  const deleteMutation = useDeleteNews();

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this article? This will remove its associated image from Cloudinary.')) {
      deleteMutation.mutate(id, {
        onSuccess: () => {
          alert('Article deleted successfully');
        },
        onError: (err) => {
          alert(`Failed to delete article: ${err.message}`);
        },
      });
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Manage Articles
        </h1>
        <Link
          to="/addnews"
          className="font-bold text-sm text-white bg-primary-500 hover:bg-primary-600 shadow-md hover:shadow-lg px-5 py-2.5 rounded-full transition-all active:scale-95"
        >
          Add New Article
        </Link>
      </div>

      {isLoading ? (
        <Loader />
      ) : isError ? (
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-center text-rose-600 font-semibold text-sm">
          Error: {error.message}
        </div>
      ) : !newsList || newsList.length === 0 ? (
        <div className="text-center py-10 text-slate-400 font-medium">
          No articles found. Click "Add New Article" to write one!
        </div>
      ) : (
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-xs">
                <tr>
                  <th className="py-4 px-6">Title</th>
                  <th className="py-4 px-6">Author</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Published Date</th>
                  <th className="py-4 px-6 text-right">Views</th>
                  <th className="py-4 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-600 font-medium">
                {newsList.map((news) => (
                  <tr key={news._id} className="hover:bg-slate-50/50 transition-all">
                    <td className="py-3.5 px-6 max-w-[280px] truncate text-primary-500 font-semibold">
                      <Link to={`/news/${news.slug || news._id}`}>{news.title}</Link>
                    </td>
                    <td className="py-3.5 px-6">{news.author}</td>
                    <td className="py-3.5 px-6 capitalize">{news.category}</td>
                    <td className="py-3.5 px-6">
                      {new Date(news.publishedAt || news.timestamp).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-6 text-right font-bold text-slate-800">{news.views || 0}</td>
                    <td className="py-3.5 px-6">
                      <div className="flex justify-center items-center gap-2">
                        <Link
                          to={`/edit-news/${news._id}`}
                          className="text-primary-500 hover:text-primary-600 hover:bg-primary-50 p-2 rounded-lg transition-colors border border-transparent hover:border-primary-100"
                          title="Edit"
                        >
                          <FaEdit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(news._id)}
                          disabled={deleteMutation.isLoading}
                          className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 p-2 rounded-lg transition-colors border border-transparent hover:border-rose-100 disabled:opacity-50"
                          title="Delete"
                        >
                          <FaTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default GetNews;
