import News from '../models/news.model.js';
import { ApiError } from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { uploadOnCloudinary, deleteFromCloudinary, extractPublicId } from '../config/cloudinary.js';

// POST /addnews
const createNews = asyncHandler(async (req, res) => {
  console.log("CREATE NEWS REQUEST RECEIVED:");
  console.log("req.body:", req.body);
  console.log("req.file:", req.file);

  const {
    title,
    author,
    description,
    content,
    url,
    imageUrl,
    link,
    sourceUrl,
    category,
    publishedAt,
    publisher
  } = req.body;

  let imgUrl = imageUrl || url;

  // Process Multer file upload if available
  if (req.file) {
    const uploadResult = await uploadOnCloudinary(req.file.path);
    if (uploadResult) {
      imgUrl = uploadResult.secure_url;
    }
  }

  const shortDesc = description || req.body.shortDescription;
  // Parse content if sent as stringified JSON from frontend TipTap editor
  let parsedContent = content || description;
  if (typeof parsedContent === 'string') {
    try {
      parsedContent = JSON.parse(parsedContent);
    } catch (e) {
      // Keep as string if it's not JSON
    }
  }

  const srcUrl = sourceUrl || link;

  if (!title || !author || !shortDesc || !parsedContent || !imgUrl || !srcUrl || !category) {
    throw new ApiError(400, "Required fields are missing: title, author, description, content, image, sourceUrl, category");
  }

  const newsItem = await News.create({
    title,
    author,
    shortDescription: shortDesc,
    content: parsedContent,
    imageUrl: imgUrl,
    sourceUrl: srcUrl,
    category: category.toLowerCase(),
    publishedAt: publishedAt || new Date(),
    publisher
  });

  res.status(201).json(newsItem);
});

// GET /news
const getNews = asyncHandler(async (req, res) => {
  const { page = 1, limit = 5, search = '', sort = 'latest', category = '' } = req.query;
  
  let query = {};
  
  // Filter by category if provided
  if (category) {
    query.category = category.toLowerCase();
  }

  if (search) {
    const searchRegex = { $regex: search, $options: 'i' };
    const searchConditions = [
      { title: searchRegex },
      { shortDescription: searchRegex },
      { author: searchRegex },
      { category: searchRegex }
    ];

    if (query.category) {
      // If we already have a category filter, we must use $and to ensure both category and search query match
      query.$and = [
        { category: query.category },
        { $or: searchConditions }
      ];
      // Remove the top-level category field to avoid conflict with $and
      delete query.category;
    } else {
      query.$or = searchConditions;
    }
  }

  // Define sorting orders
  let sortOption = { publishedAt: -1 };
  if (sort === 'oldest') {
    sortOption = { publishedAt: 1 };
  } else if (sort === 'views') {
    sortOption = { views: -1 };
  }

  const articles = await News.find(query)
    .sort(sortOption)
    .skip((page - 1) * limit)
    .limit(parseInt(limit));
  
  const count = await News.countDocuments(query);
  
  res.status(200).json({
    articles,
    totalPages: Math.ceil(count / limit),
    currentPage: parseInt(page)
  });
});

// GET /getnews
const getAllNews = asyncHandler(async (req, res) => {
  const { search = '' } = req.query;
  
  let query = {};
  if (search) {
    query = {
      $or: [
        { title: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } }
      ]
    };
  }

  const data = await News.find(query).sort({ publishedAt: -1 });
  res.status(200).json(data);
});

// GET /news/:category
const getNewsByCategory = asyncHandler(async (req, res) => {
  const { category } = req.params;
  const articles = await News.find({ category: category.toLowerCase() }).sort({ publishedAt: -1 });
  res.status(200).json(articles);
});

// GET /getnews/today
const getTodayNews = asyncHandler(async (req, res) => {
  const today = new Date();
  const startOfDay = new Date(today.setHours(0, 0, 0, 0)).toISOString();
  const endOfDay = new Date(today.setHours(23, 59, 59, 999)).toISOString();

  const data = await News.find({
    publishedAt: { $gte: startOfDay, $lte: endOfDay }
  }).sort({ publishedAt: -1 });
  res.status(200).json(data);
});

// GET /getnews/:id
const getNewsById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  let newsItem;
  if (id.match(/^[0-9a-fA-F]{24}$/)) {
    newsItem = await News.findById(id);
  } else {
    newsItem = await News.findOne({ slug: id });
  }

  if (!newsItem) {
    throw new ApiError(404, "News article not found");
  }

  res.status(200).json(newsItem);
});

// PUT /updatenews/:id and /editnews/:id
const updateNews = asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  const {
    title,
    author,
    description,
    content,
    url,
    imageUrl,
    link,
    sourceUrl,
    category,
    publishedAt,
    publisher
  } = req.body;

  const newsItem = await News.findById(id);
  if (!newsItem) {
    throw new ApiError(404, "News article not found");
  }

  // Handle Cloudinary upload if a new file is provided
  if (req.file) {
    const uploadResult = await uploadOnCloudinary(req.file.path);
    if (uploadResult) {
      // Extract and delete old Cloudinary image to prevent orphan files
      const oldPublicId = extractPublicId(newsItem.imageUrl);
      if (oldPublicId) {
        await deleteFromCloudinary(oldPublicId);
      }
      newsItem.imageUrl = uploadResult.secure_url;
    }
  } else if (imageUrl !== undefined) {
    newsItem.imageUrl = imageUrl;
  } else if (url !== undefined) {
    newsItem.imageUrl = url;
  }

  // Update other text properties
  if (title !== undefined) newsItem.title = title;
  if (author !== undefined) newsItem.author = author;
  if (description !== undefined) newsItem.shortDescription = description;
  if (req.body.shortDescription !== undefined) newsItem.shortDescription = req.body.shortDescription;
  
  if (content !== undefined) {
    let parsedContent = content;
    if (typeof parsedContent === 'string') {
      try {
        parsedContent = JSON.parse(parsedContent);
      } catch (e) {}
    }
    newsItem.content = parsedContent;
  }
  
  if (link !== undefined) newsItem.sourceUrl = link;
  if (sourceUrl !== undefined) newsItem.sourceUrl = sourceUrl;
  if (category !== undefined) newsItem.category = category.toLowerCase();
  if (publishedAt !== undefined) newsItem.publishedAt = publishedAt;
  if (publisher !== undefined) newsItem.publisher = publisher;

  await newsItem.save();

  res.status(200).json(newsItem);
});

// DELETE /deletenews/:id
const deleteNews = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const newsItem = await News.findById(id);
  
  if (!newsItem) {
    throw new ApiError(404, "News article not found");
  }

  // Delete associated Cloudinary asset
  const publicId = extractPublicId(newsItem.imageUrl);
  if (publicId) {
    await deleteFromCloudinary(publicId);
  }

  await newsItem.deleteOne();

  res.status(200).json({ success: true, message: 'News and media deleted successfully' });
});

// PATCH /news/:id/view - Dedicated view tracker endpoint
export const trackArticleView = asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  const newsItem = await News.findByIdAndUpdate(
    id,
    { $inc: { views: 1 } },
    { new: true }
  );

  if (!newsItem) {
    throw new ApiError(404, "News article not found");
  }

  res.status(200).json({ success: true, views: newsItem.views });
});

export {
  createNews,
  getNews,
  getAllNews,
  getNewsByCategory,
  getTodayNews,
  getNewsById,
  updateNews,
  deleteNews
};
export default createNews;
