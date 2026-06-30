import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { FaFileAlt, FaTags, FaEye, FaHistory } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Loader from '../../components/Loader/Loader.jsx';
import { useDashboardAnalytics } from '../../hooks/useNewsQueries.js';

const COLORS = ['#3f51b5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export const Dashboard = () => {
  const { data: analytics, isLoading, isError, error } = useDashboardAnalytics();

  if (isLoading) return <Loader />;

  if (isError) {
    return (
      <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-center text-rose-600 font-semibold text-sm my-6">
        Failed to load dashboard metrics: {error.message}
      </div>
    );
  }

  const {
    totalArticles = 0,
    totalCategories = 0,
    mostViewed = [],
    recentlyPublished = [],
    categoryDistribution = [],
    monthlyPublishing = []
  } = analytics || {};

  return (
    <div className="w-full">
      <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-6">
        Admin Dashboard
      </h1>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {/* Total Articles Card */}
        <div className="bg-blue-50/50 border border-blue-100/75 rounded-2xl p-6 flex justify-between items-center text-blue-700">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-500/80">Total Articles</h3>
            <p className="text-4xl font-extrabold mt-2 tracking-tight">{totalArticles}</p>
          </div>
          <FaFileAlt className="w-12 h-12 opacity-80" />
        </div>

        {/* Categories Card */}
        <div className="bg-emerald-50/50 border border-emerald-100/75 rounded-2xl p-6 flex justify-between items-center text-emerald-700">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-500/80">Categories</h3>
            <p className="text-4xl font-extrabold mt-2 tracking-tight">{totalCategories}</p>
          </div>
          <FaTags className="w-12 h-12 opacity-80" />
        </div>

        {/* Trending Views Card */}
        <div className="bg-amber-50/50 border border-amber-100/75 rounded-2xl p-6 flex justify-between items-center text-amber-700">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-500/80">Trending Views</h3>
            <p className="text-4xl font-extrabold mt-2 tracking-tight">
              {mostViewed.reduce((acc, curr) => acc + (curr.views || 0), 0)}
            </p>
          </div>
          <FaEye className="w-12 h-12 opacity-80" />
        </div>

        {/* Recent Updates Card */}
        <div className="bg-rose-50/50 border border-rose-100/75 rounded-2xl p-6 flex justify-between items-center text-rose-700">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-rose-500/80">Recent Updates</h3>
            <p className="text-4xl font-extrabold mt-2 tracking-tight">5</p>
          </div>
          <FaHistory className="w-12 h-12 opacity-80" />
        </div>
      </div>

      {/* Visual Recharts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Line Chart: Publishing trends */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-800 mb-4">Monthly Publishing History</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyPublishing.length > 0 ? monthlyPublishing : [{ month: 'N/A', count: 0 }]}>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#3f51b5" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Category Distribution */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <h2 className="text-base font-bold text-slate-800 mb-2">Category Distribution</h2>
          <div className="h-[250px] flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  dataKey="count"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={75}
                  label={({ category }) => category}
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Lists Section: Most Viewed & Recently Published */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top 5 Viewed */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
            <FaEye className="text-primary-500" /> Top 5 Viewed Articles
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold">
                  <th className="pb-2">Title</th>
                  <th className="pb-2">Category</th>
                  <th className="pb-2 text-right">Views</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-600 font-medium">
                {mostViewed.map((art) => (
                  <tr key={art._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-2.5 max-w-[200px] truncate pr-4 text-primary-500 font-semibold">
                      <Link to={`/news/${art.slug || art._id}`}>{art.title}</Link>
                    </td>
                    <td className="py-2.5 capitalize">{art.category}</td>
                    <td className="py-2.5 text-right font-bold text-slate-800">{art.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recently Published */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
            <FaHistory className="text-rose-500" /> Recently Published
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold">
                  <th className="pb-2">Title</th>
                  <th className="pb-2">Category</th>
                  <th className="pb-2 text-right">Published Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-600 font-medium">
                {recentlyPublished.map((art) => (
                  <tr key={art._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-2.5 max-w-[200px] truncate pr-4 text-primary-500 font-semibold">
                      <Link to={`/news/${art.slug || art._id}`}>{art.title}</Link>
                    </td>
                    <td className="py-2.5 capitalize">{art.category}</td>
                    <td className="py-2.5 text-right text-slate-500">
                      {new Date(art.publishedAt || art.timestamp).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
