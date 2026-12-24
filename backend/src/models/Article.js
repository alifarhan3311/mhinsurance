import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, default: '' },
    body: { type: String, default: '' },
    coverImage: { type: String, default: '' },
    category: { type: String, default: '' },
    tags: [String],
    author: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    publishedAt: Date,
    seo: { title: String, description: String },
  },
  { timestamps: true },
);

articleSchema.index({ status: 1, publishedAt: -1 });

export const Article = mongoose.model('Article', articleSchema);
