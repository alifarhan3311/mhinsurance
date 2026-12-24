import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import clsx from 'clsx';
import { AdminHeading, Loaded, panel } from '../../components/admin/parts.jsx';
import { FormError } from '../../components/forms/parts.jsx';
import { ArticleCover, Button, Checkbox, Input, Select, Textarea } from '../../components/ui/index.js';
import Markdown from '../../components/ui/Markdown.jsx';
import { ADMIN } from '../../content/admin.js';
import { RESOURCES } from '../../content/resources.js';
import { useRequest } from '../../hooks/useRequest.js';
import {
  deleteArticle,
  fetchArticleById,
  saveArticle,
  serverMessage,
  uploadImage,
} from '../../lib/adminApi.js';
import { Seo } from '../../lib/seo.jsx';

const text = ADMIN.articles;
const { common } = ADMIN;
const EMPTY = {
  title: '',
  slug: '',
  excerpt: '',
  body: '',
  coverImage: '',
  category: RESOURCES.categories[0],
  tags: [],
  author: '',
  status: 'draft',
  seo: { title: '', description: '' },
};

function CoverField({ value, onChange }) {
  const [state, setState] = useState({ uploading: false, error: '' });

  const upload = async (event) => {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file) return;
    setState({ uploading: true, error: '' });
    try {
      const { url } = await uploadImage(file);
      onChange(url);
      setState({ uploading: false, error: '' });
    } catch (error) {
      setState({ uploading: false, error: serverMessage(error, text.uploadFailed) });
    }
  };

  return (
    <div>
      {value && (
        <ArticleCover
          article={{ coverImage: value }}
          sizes="20rem"
          className="mb-3 aspect-[3/2] overflow-hidden rounded-control"
        />
      )}
      <label className="grid gap-2">
        <span className="font-medium">{text.cover}</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          disabled={state.uploading}
          onChange={upload}
          className="w-full text-sm file:mr-3 file:min-h-10 file:rounded-lg file:border file:border-solid file:border-ink/30 file:bg-white file:px-4"
        />
        <span className="text-sm text-slate-600">
          {state.uploading ? text.uploading : text.coverHint}
        </span>
      </label>
      <FormError>{state.error}</FormError>
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="mt-2 text-sm underline underline-offset-4"
        >
          {text.removeCover}
        </button>
      )}
    </div>
  );
}

function Editor({ article }) {
  const navigate = useNavigate();
  const [draft, setDraft] = useState({ ...EMPTY, ...article, seo: { ...EMPTY.seo, ...article?.seo } });
  const [tags, setTags] = useState(draft.tags.join(', '));
  const [preview, setPreview] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [state, setState] = useState({ busy: false, saved: false, error: '' });
  const id = article?._id;

  const set = (changes) => {
    setDraft((current) => ({ ...current, ...changes }));
    setState((current) => ({ ...current, saved: false }));
  };
  const field = (name) => ({
    label: text[name],
    value: draft[name],
    onChange: (event) => set({ [name]: event.target.value }),
  });

  const run = async (action) => {
    setState({ busy: true, saved: false, error: '' });
    try {
      await action();
      setState({ busy: false, saved: true, error: '' });
    } catch (error) {
      setState({ busy: false, saved: false, error: serverMessage(error, common.saveFailed) });
    }
  };

  const save = (event) => {
    event.preventDefault();
    if (!draft.title.trim()) {
      setState({ busy: false, saved: false, error: text.titleRequired });
      return;
    }
    run(async () => {
      const { title, slug, excerpt, body, coverImage, category, author, status, seo } = draft;
      const saved = await saveArticle(id, {
        title,
        slug,
        excerpt,
        body,
        coverImage,
        category,
        author,
        status,
        seo,
        tags: tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
      });
      setDraft((current) => ({ ...current, slug: saved.slug }));
      if (!id) navigate(`/admin/articles/${saved._id}`, { replace: true });
    });
  };

  const remove = () =>
    run(async () => {
      await deleteArticle(id);
      navigate('/admin/articles');
    });

  return (
    <form noValidate onSubmit={save} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="grid content-start gap-5">
        <Input {...field('title')} />
        <Textarea {...field('excerpt')} rows={2} hint={text.excerptHint} />
        <div>
          <div className="mb-2 flex gap-4">
            {[false, true].map((isPreview) => (
              <button
                key={String(isPreview)}
                type="button"
                aria-pressed={preview === isPreview}
                onClick={() => setPreview(isPreview)}
                className={clsx(
                  'border-b-2 py-1',
                  preview === isPreview ? 'border-brand' : 'border-transparent text-slate-600',
                )}
              >
                {isPreview ? text.preview : text.write}
              </button>
            ))}
          </div>
          {preview ? (
            <div className={`${panel} min-h-[34rem] p-6`}>
              <Markdown>{draft.body}</Markdown>
            </div>
          ) : (
            <Textarea {...field('body')} rows={24} hint={text.bodyHint} />
          )}
        </div>
      </div>

      <div className="grid content-start gap-5">
        <div className={`${panel} grid gap-4 p-5`}>
          <Checkbox
            label={text.publish}
            checked={draft.status === 'published'}
            onChange={(event) => set({ status: event.target.checked ? 'published' : 'draft' })}
          />
          <Button type="submit" disabled={state.busy}>
            {state.busy ? common.saving : common.save}
          </Button>
          <p role="status" className="text-sm text-brand-600 empty:hidden">
            {state.saved && common.saved}
          </p>
          <FormError>{state.error}</FormError>
          {id && article.status === 'published' && (
            <a
              href={`/resources/${draft.slug}`}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              {text.view}
            </a>
          )}
        </div>
        <CoverField value={draft.coverImage} onChange={(coverImage) => set({ coverImage })} />
        <Select
          {...field('category')}
          options={RESOURCES.categories.map((name) => ({ value: name, label: name }))}
        />
        <Input {...field('slug')} hint={text.slugHint} />
        <Input
          label={text.tags}
          hint={text.tagsHint}
          value={tags}
          onChange={(event) => setTags(event.target.value)}
        />
        <Input {...field('author')} />
        <Input
          label={text.seoTitle}
          value={draft.seo.title}
          onChange={(event) => set({ seo: { ...draft.seo, title: event.target.value } })}
        />
        <Textarea
          label={text.seoDescription}
          rows={3}
          value={draft.seo.description}
          onChange={(event) => set({ seo: { ...draft.seo, description: event.target.value } })}
        />
        {id && !confirming && (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="justify-self-start text-danger underline underline-offset-4"
          >
            {common.delete}
          </button>
        )}
        {confirming && (
          <div role="alert" className="rounded-control border border-danger p-4">
            <p>{text.confirmDelete}</p>
            <div className="mt-3 flex gap-2">
              <Button variant="secondary" onClick={() => setConfirming(false)}>
                {text.keep}
              </Button>
              <Button onClick={remove} disabled={state.busy} className="!bg-danger">
                {common.delete}
              </Button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

function ExistingArticle({ id }) {
  const request = useRequest((signal) => fetchArticleById(id, signal), id);
  return <Loaded request={request}>{(article) => <Editor article={article} />}</Loaded>;
}

export default function ArticleEditorPage() {
  const { id } = useParams();
  const title = id ? ADMIN.pages.editArticle : ADMIN.pages.newArticle;
  return (
    <>
      <Seo title={title} noindex />
      <AdminHeading title={title} />
      {id ? <ExistingArticle key={id} id={id} /> : <Editor />}
    </>
  );
}
