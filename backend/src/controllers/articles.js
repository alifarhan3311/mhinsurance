import { Article } from '../models/Article.js';
import { HttpError } from '../utils/httpError.js';
import { escapeRegex, slugify } from '../utils/text.js';

const PUBLIC_FIELDS = '-status -__v -createdAt';

export async function listPublished(req, res) {
  const { category, search, page = 1, limit = 9 } = req.valid;
  const filter = { status: 'published', publishedAt: { $lte: new Date() } };
  if (category) filter.category = category;
  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ title: pattern }, { excerpt: pattern }, { body: pattern }, { tags: pattern }];
  }
  const [items, total] = await Promise.all([
    Article.find(filter)
      .select(PUBLIC_FIELDS)
      .sort({ publishedAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Article.countDocuments(filter),
  ]);
  res.json({ items, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
}

export async function getPublished(req, res) {
  const published = { status: 'published', publishedAt: { $lte: new Date() } };
  const article = await Article.findOne({ ...published, slug: String(req.params.slug) })
    .select(PUBLIC_FIELDS)
    .lean();
  if (!article) throw new HttpError(404, 'Article not found');

  // Same topic first, then the newest of the rest.
  const others = await Article.find({ ...published, _id: { $ne: article._id } })
    .select(PUBLIC_FIELDS)
    .sort({ publishedAt: -1 })
    .limit(30)
    .lean();
  const related = [
    ...others.filter(({ category }) => category === article.category),
    ...others.filter(({ category }) => category !== article.category),
  ].slice(0, 3);
  res.json({ article, related });
}

export async function listAll(_req, res) {
  const items = await Article.find().select('-body').sort({ updatedAt: -1 }).lean();
  res.json({ items });
}

export async function getById(req, res) {
  const article = await Article.findById(req.params.id).lean();
  if (!article) throw new HttpError(404, 'Article not found');
  res.json(article);
}

export async function create(req, res) {
  const { slug, ...fields } = req.valid;
  const article = new Article({ ...fields, slug: slugify(slug || fields.title) });
  if (!article.slug) throw new HttpError(400, 'Add a web address for this article');
  if (article.status === 'published') article.publishedAt = new Date();
  await article.save();
  res.status(201).json(article);
}

export async function update(req, res) {
  const article = await Article.findById(req.params.id);
  if (!article) throw new HttpError(404, 'Article not found');
  const { slug, ...fields } = req.valid;
  article.set(fields);
  if (slug) article.slug = slugify(slug) || article.slug;
  // Keep the first publication date when an article goes back to draft and returns.
  if (article.status === 'published') article.publishedAt ??= new Date();
  await article.save();
  res.json(article);
}

export async function remove(req, res) {
  const { deletedCount } = await Article.deleteOne({ _id: req.params.id });
  if (!deletedCount) throw new HttpError(404, 'Article not found');
  res.status(204).end();
}
