import mongoose from 'mongoose';

// Simple helper to slugify a string
const generateSlug = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // remove non-alphanumeric except space and dash
    .replace(/[\s_]+/g, '-')  // replace spaces/underscores with single dash
    .replace(/^-+|-+$/g, ''); // trim leading/trailing dashes
};

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
    },
    content: {
      type: mongoose.Schema.Types.Mixed, // Supports TipTap JSON block structure OR plain text string
      required: [true, 'Content is required'],
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true,
    },
    sourceUrl: {
      type: String,
      required: [true, 'Source URL is required'],
      trim: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    publishedAt: {
      type: Date,
      default: Date.now,
    },
    publisher: {
      type: String,
      trim: true,
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes for optimization
newsSchema.index({ slug: 1 });
newsSchema.index({ category: 1 });
newsSchema.index({ publishedAt: -1 });

// Full text index on title, author, and category for advanced search filtering
newsSchema.index({ title: 'text', author: 'text', category: 'text' });

// Pre-save hook to generate a unique slug
newsSchema.pre('save', async function (next) {
  if (this.isModified('title') && !this.slug) {
    let slugCandidate = generateSlug(this.title);
    let count = 0;
    while (true) {
      const currentCandidate = count === 0 ? slugCandidate : `${slugCandidate}-${count}`;
      const existing = await this.constructor.findOne({
        slug: currentCandidate,
        _id: { $ne: this._id },
      });
      if (!existing) {
        this.slug = currentCandidate;
        break;
      }
      count++;
    }
  }
  next();
});

// Legacy Virtuals for backward compatibility with older client code / tests
newsSchema.virtual('url')
  .get(function () {
    return this.imageUrl;
  })
  .set(function (val) {
    this.imageUrl = val;
  });

newsSchema.virtual('description')
  .get(function () {
    return this.shortDescription || (typeof this.content === 'string' ? this.content : '');
  })
  .set(function (val) {
    this.shortDescription = val;
    if (!this.content) {
      this.content = val;
    }
  });

newsSchema.virtual('link')
  .get(function () {
    return this.sourceUrl;
  })
  .set(function (val) {
    this.sourceUrl = val;
  });

newsSchema.virtual('timestamp')
  .get(function () {
    return this.publishedAt ? this.publishedAt.toISOString() : new Date().toISOString();
  })
  .set(function (val) {
    this.publishedAt = val ? new Date(val) : new Date();
  });

const News = mongoose.model('news', newsSchema);
export default News;
export { News };
