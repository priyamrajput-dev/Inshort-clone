import News from '../models/news.model.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getDashboardAnalytics = asyncHandler(async (req, res) => {
  // 1. Total Articles
  const totalArticles = await News.countDocuments();

  // 2. Total unique categories
  const categoriesList = await News.distinct('category');
  const totalCategories = categoriesList.length;

  // 3. Most Viewed Articles (top 5)
  const mostViewed = await News.find()
    .sort({ views: -1 })
    .limit(5)
    .select('title views category slug author');

  // 4. Recently Published Articles (top 5)
  const recentlyPublished = await News.find()
    .sort({ publishedAt: -1 })
    .limit(5)
    .select('title publishedAt category slug author');

  // 5. Category Distribution Aggregation
  const categoryDistribution = await News.aggregate([
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 }
      }
    },
    {
      $project: {
        category: '$_id',
        count: 1,
        _id: 0
      }
    },
    {
      $sort: { count: -1 }
    }
  ]);

  // 6. Monthly Publishing Statistics Aggregation (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const monthlyPublishing = await News.aggregate([
    {
      $match: {
        publishedAt: { $gte: sixMonthsAgo }
      }
    },
    {
      $group: {
        _id: {
          year: { $year: '$publishedAt' },
          month: { $month: '$publishedAt' }
        },
        count: { $sum: 1 }
      }
    },
    {
      $sort: { '_id.year': 1, '_id.month': 1 }
    },
    {
      $project: {
        month: {
          $concat: [
            { $toString: '$_id.year' },
            '-',
            {
              $cond: {
                if: { $lt: ['$_id.month', 10] },
                then: { $concat: ['0', { $toString: '$_id.month' }] },
                else: { $toString: '$_id.month' }
              }
            }
          ]
        },
        count: 1,
        _id: 0
      }
    }
  ]);

  res.status(200).json({
    totalArticles,
    totalCategories,
    mostViewed,
    recentlyPublished,
    categoryDistribution,
    monthlyPublishing
  });
});
