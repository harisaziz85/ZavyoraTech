import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Save, Loader2, Star } from 'lucide-react';
import AdminImageField from './AdminImageField';

const SERVICE_ICONS = [
  'Globe',
  'Smartphone',
  'Brain',
  'Palette',
  'TrendingUp',
  'Boxes',
  'Code2',
  'Cloud',
  'Shield',
  'Zap',
];

const ACCENT_PRESETS = ['#00A7E1', '#00E5FF', '#6366F1', '#10B981', '#EC66B7', '#F59E0B'];

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getTodayLabel() {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}

function buildInitialState(section, item, existingCount) {
  if (section === 'blogs') {
    const content =
      Array.isArray(item?.content) && item.content.length > 0
        ? item.content.map((s) => ({
            heading: s.heading || '',
            body: Array.isArray(s.paragraphs) ? s.paragraphs.join('\n\n') : '',
          }))
        : [{ heading: '', body: '' }];
    return {
      id: item?.id || '',
      title: item?.title || '',
      category: item?.category || 'AI & Machine Learning',
      readTime: item?.readTime || '5 min read',
      date: item?.date || getTodayLabel(),
      featured: Boolean(item?.featured),
      image: item?.image || '',
      excerpt: item?.excerpt || '',
      tagsText: Array.isArray(item?.tags) ? item.tags.join(', ') : '',
      authorName: item?.author?.name || 'Haris Aziz',
      authorRole: item?.author?.role || 'Chief Architect, Zavyora Tech',
      authorAvatar: item?.author?.avatar || '',
      sections: content,
    };
  }

  if (section === 'projects') {
    const stack = Array.isArray(item?.techStack)
      ? item.techStack
      : Array.isArray(item?.tags)
        ? item.tags
        : [];
    return {
      id: item?.id ? String(item.id) : '',
      title: item?.title || '',
      subtitle: item?.subtitle || '',
      client: item?.client || '',
      timeline: item?.timeline || '',
      stats: item?.stats || '',
      accent: item?.accent || '#00A7E1',
      image: item?.image || '',
      overview: item?.overview || '',
      challenge: item?.challenge || '',
      solution: item?.solution || '',
      techText: stack.join(', '),
      deliverablesText: Array.isArray(item?.deliverables) ? item.deliverables.join('\n') : '',
    };
  }

  if (section === 'products') {
    const tech = Array.isArray(item?.tech)
      ? item.tech
      : Array.isArray(item?.techStack)
        ? item.techStack
        : [];
    return {
      id: item?.id || '',
      name: item?.name || '',
      badge: item?.badge || 'ENTERPRISE SAAS',
      tagline: item?.tagline || '',
      visitUrl: item?.visitUrl || '',
      accent: item?.accent || '#00A7E1',
      previewImg: item?.previewImg || item?.image || '',
      description: item?.description || item?.overview || '',
      architecture: item?.architecture || '',
      techText: tech.join(', '),
      featuresText: Array.isArray(item?.features) ? item.features.join('\n') : '',
    };
  }

  if (section === 'testimonials') {
    return {
      id: item?.id ? String(item.id) : String(Date.now()),
      author: item?.author || '',
      role: item?.role || '',
      company: item?.company || '',
      rating: Number(item?.rating) || 5,
      metric: item?.metric || '',
      avatar: item?.avatar || '',
      quote: item?.quote || '',
    };
  }

  if (section === 'services') {
    const nextNum = String(existingCount + 1).padStart(2, '0');
    return {
      id: item?.id || '',
      number: item?.number || nextNum,
      name: item?.name || '',
      tagline: item?.tagline || '',
      iconName: item?.iconName || 'Globe',
      color: item?.color || '#00A7E1',
      headline: item?.headline || '',
      overview: item?.overview || '',
      pointsText: Array.isArray(item?.points) ? item.points.join('\n') : '',
    };
  }

  // faqs
  return {
    id: item?.id !== undefined ? String(item.id) : String(Date.now()),
    category: item?.category || 'engagement',
    tag: item?.tag || 'General',
    question: item?.question || '',
    answer: item?.answer || '',
  };
}

const SECTION_LABELS = {
  blogs: 'Blog Article',
  projects: 'Project Case Study',
  products: 'SaaS Product',
  testimonials: 'Client Testimonial',
  services: 'Service Offering',
  faqs: 'FAQ Item',
};

const inputCls =
  'w-full px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00A7E1] focus:ring-2 focus:ring-[#00A7E1]/20 transition-all';
const labelCls = 'block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5';

export default function CmsItemModal({
  open,
  section,
  item,
  existingCount = 0,
  token,
  saving = false,
  onClose,
  onSave,
}) {
  const isEditing = Boolean(item);
  const [form, setForm] = useState(() => buildInitialState(section, item, existingCount));
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setForm(buildInitialState(section, item, existingCount));
      setError('');
    }
  }, [open, section, item, existingCount]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const setField = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (section === 'blogs') {
      if (!form.title.trim()) return setError('Blog title is required.');
      const finalId = slugify(form.id || form.title) || `blog-${Date.now()}`;
      const content = (form.sections || [])
        .map((s) => ({
          heading: s.heading.trim(),
          paragraphs: s.body
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean),
        }))
        .filter((s) => s.heading || s.paragraphs.length > 0);
      const tags = form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      return onSave({
        id: finalId,
        title: form.title.trim(),
        excerpt: form.excerpt.trim(),
        category: form.category.trim() || 'Tech Insights',
        readTime: form.readTime.trim() || '5 min read',
        date: form.date.trim() || getTodayLabel(),
        featured: Boolean(form.featured),
        image: form.image.trim() || '/assets/hero_blogs.jpg',
        tags,
        author: {
          name: form.authorName.trim() || 'Zavyora Team',
          role: form.authorRole.trim() || 'Zavyora Tech',
          avatar: form.authorAvatar.trim() || '/assets/logo.png',
        },
        content,
      });
    }

    if (section === 'projects') {
      if (!form.title.trim()) return setError('Project title is required.');
      const finalId = slugify(form.id || form.title) || String(Date.now());
      const techStack = form.techText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const deliverables = form.deliverablesText
        .split('\n')
        .map((d) => d.trim())
        .filter(Boolean);

      return onSave({
        id: finalId,
        title: form.title.trim(),
        subtitle: form.subtitle.trim() || 'Enterprise Software',
        client: form.client.trim() || 'Enterprise Client',
        timeline: form.timeline.trim() || 'Production Launch',
        stats: form.stats.trim(),
        accent: form.accent || '#00A7E1',
        image: form.image.trim() || '/assets/hero_projects.jpg',
        overview: form.overview.trim(),
        challenge: form.challenge.trim(),
        solution: form.solution.trim(),
        deliverables,
        techStack,
      });
    }

    if (section === 'products') {
      if (!form.name.trim()) return setError('Product name is required.');
      const finalId = slugify(form.id || form.name) || `product-${Date.now()}`;
      const tech = form.techText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const features = form.featuresText
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean);

      return onSave({
        id: finalId,
        name: form.name.trim(),
        badge: form.badge.trim() || 'ENTERPRISE SAAS',
        tagline: form.tagline.trim(),
        description: form.description.trim(),
        architecture: form.architecture.trim(),
        features,
        tech,
        previewImg: form.previewImg.trim() || '/assets/hero_projects.jpg',
        visitUrl: form.visitUrl.trim(),
        accent: form.accent || '#00A7E1',
      });
    }

    if (section === 'testimonials') {
      if (!form.author.trim() || !form.quote.trim()) {
        return setError('Client name and quote are required.');
      }
      return onSave({
        id: form.id || String(Date.now()),
        author: form.author.trim(),
        role: form.role.trim(),
        company: form.company.trim(),
        rating: Math.max(1, Math.min(5, Number(form.rating) || 5)),
        metric: form.metric.trim() || 'Verified Client',
        avatar: form.avatar.trim() || '/assets/logo.png',
        quote: form.quote.trim(),
      });
    }

    if (section === 'services') {
      if (!form.name.trim()) return setError('Service name is required.');
      const finalId = slugify(form.id || form.name) || `service-${Date.now()}`;
      const points = form.pointsText
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean);

      return onSave({
        id: finalId,
        number: form.number.trim() || '01',
        name: form.name.trim(),
        tagline: form.tagline.trim(),
        iconName: form.iconName || 'Globe',
        color: form.color || '#00A7E1',
        headline: form.headline.trim(),
        overview: form.overview.trim(),
        points,
      });
    }

    // faqs
    if (!form.question.trim() || !form.answer.trim()) {
      return setError('Question and answer are both required.');
    }
    return onSave({
      id: form.id || String(Date.now()),
      category: form.category || 'engagement',
      tag: form.tag.trim() || 'General',
      question: form.question.trim(),
      answer: form.answer.trim(),
    });
  };

  const addBlogSection = () => {
    setForm((prev) => ({
      ...prev,
      sections: [...(prev.sections || []), { heading: '', body: '' }],
    }));
  };

  const updateBlogSection = (idx, key, val) => {
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) => (i === idx ? { ...s, [key]: val } : s)),
    }));
  };

  const removeBlogSection = (idx) => {
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== idx),
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl h-full bg-[#040917] border-l border-slate-800/90 shadow-2xl flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-800/80 flex items-center justify-between gap-4 shrink-0">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#00E5FF]">
              {isEditing ? 'Edit Record' : 'Create New'}
            </span>
            <h2 className="text-lg font-bold text-white mt-0.5">
              {SECTION_LABELS[section] || 'Content Item'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs">
              {error}
            </div>
          )}

          {/* ==================== BLOGS FORM ==================== */}
          {section === 'blogs' && (
            <>
              <div>
                <label className={labelCls}>Article Title *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      title: val,
                      id: !isEditing && !prev.idTouched ? slugify(val) : prev.id,
                    }));
                  }}
                  placeholder="e.g. Scaling Multi-Agent AI Systems in Production"
                  className={inputCls}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>URL Slug (ID)</label>
                  <input
                    type="text"
                    value={form.id}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, id: slugify(e.target.value), idTouched: true }))
                    }
                    placeholder="auto-generated-from-title"
                    className={`${inputCls} font-mono text-xs`}
                  />
                </div>
                <div>
                  <label className={labelCls}>Category</label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) => setField('category', e.target.value)}
                    placeholder="AI & Machine Learning"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div>
                  <label className={labelCls}>Read Time</label>
                  <input
                    type="text"
                    value={form.readTime}
                    onChange={(e) => setField('readTime', e.target.value)}
                    placeholder="6 min read"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Publish Date</label>
                  <input
                    type="text"
                    value={form.date}
                    onChange={(e) => setField('date', e.target.value)}
                    placeholder="Dec 12, 2026"
                    className={inputCls}
                  />
                </div>
                <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={Boolean(form.featured)}
                    onChange={(e) => setField('featured', e.target.checked)}
                    className="w-4 h-4 accent-[#00A7E1]"
                  />
                  <span className="text-xs font-medium text-slate-200">Featured Post</span>
                </label>
              </div>

              <AdminImageField
                label="Cover Image"
                value={form.image}
                onChange={(val) => setField('image', val)}
                token={token}
              />

              <div>
                <label className={labelCls}>Short Excerpt / Summary</label>
                <textarea
                  rows={3}
                  value={form.excerpt}
                  onChange={(e) => setField('excerpt', e.target.value)}
                  placeholder="Concise summary displayed on blog cards..."
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Tags (comma-separated)</label>
                <input
                  type="text"
                  value={form.tagsText}
                  onChange={(e) => setField('tagsText', e.target.value)}
                  placeholder="Agentic AI, Kubernetes, Next.js, FastAPI"
                  className={inputCls}
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 flex flex-col gap-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#00E5FF]">
                  Author Details
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Author Name</label>
                    <input
                      type="text"
                      value={form.authorName}
                      onChange={(e) => setField('authorName', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Author Role</label>
                    <input
                      type="text"
                      value={form.authorRole}
                      onChange={(e) => setField('authorRole', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                </div>
                <AdminImageField
                  label="Author Avatar"
                  value={form.authorAvatar}
                  onChange={(val) => setField('authorAvatar', val)}
                  token={token}
                  compact
                />
              </div>

              {/* Dynamic Blog Content Sections */}
              <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#00E5FF]">
                    Article Body Sections
                  </span>
                  <button
                    type="button"
                    onClick={addBlogSection}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00A7E1]/15 border border-[#00A7E1]/40 text-[#00E5FF] text-xs font-medium hover:bg-[#00A7E1]/25 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Section</span>
                  </button>
                </div>

                {(form.sections || []).map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-slate-400">
                        Section {idx + 1}
                      </span>
                      {form.sections.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeBlogSection(idx)}
                          className="text-rose-400 hover:text-rose-300 text-xs inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => updateBlogSection(idx, 'heading', e.target.value)}
                      placeholder="Section Heading (H2)"
                      className={inputCls}
                    />
                    <textarea
                      rows={4}
                      value={sec.body}
                      onChange={(e) => updateBlogSection(idx, 'body', e.target.value)}
                      placeholder="Write paragraphs here (separate multiple paragraphs with a blank line)..."
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ==================== PROJECTS FORM ==================== */}
          {section === 'projects' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Project Title *</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title: val,
                        id: !isEditing && !prev.idTouched ? slugify(val) : prev.id,
                      }));
                    }}
                    placeholder="AETHER CLOUD PLATFORM"
                    className={inputCls}
                    required
                  />
                </div>
                <div>
                  <label className={labelCls}>URL Slug / ID</label>
                  <input
                    type="text"
                    value={form.id}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, id: slugify(e.target.value), idTouched: true }))
                    }
                    placeholder="aether-cloud-platform"
                    className={`${inputCls} font-mono text-xs`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Category / Subtitle</label>
                  <input
                    type="text"
                    value={form.subtitle}
                    onChange={(e) => setField('subtitle', e.target.value)}
                    placeholder="Enterprise SaaS / Infrastructure"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Highlight Badge</label>
                  <input
                    type="text"
                    value={form.stats}
                    onChange={(e) => setField('stats', e.target.value)}
                    placeholder="Multi-Cloud Fabric"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Client Name</label>
                  <input
                    type="text"
                    value={form.client}
                    onChange={(e) => setField('client', e.target.value)}
                    placeholder="CloudScale Global Inc."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Timeline</label>
                  <input
                    type="text"
                    value={form.timeline}
                    onChange={(e) => setField('timeline', e.target.value)}
                    placeholder="6 Months Deployment"
                    className={inputCls}
                  />
                </div>
              </div>

              <AdminImageField
                label="Project Cover Image"
                value={form.image}
                onChange={(val) => setField('image', val)}
                token={token}
              />

              <div>
                <label className={labelCls}>Accent Glow Color</label>
                <div className="flex flex-wrap items-center gap-2">
                  {ACCENT_PRESETS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setField('accent', hex)}
                      className={`w-8 h-8 rounded-lg border-2 cursor-pointer transition-transform ${
                        form.accent === hex ? 'border-white scale-110' : 'border-slate-700'
                      }`}
                      style={{ backgroundColor: hex }}
                      aria-label={`Select color ${hex}`}
                    />
                  ))}
                  <input
                    type="text"
                    value={form.accent}
                    onChange={(e) => setField('accent', e.target.value)}
                    className="w-28 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Project Overview</label>
                <textarea
                  rows={3}
                  value={form.overview}
                  onChange={(e) => setField('overview', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>The Architectural Challenge</label>
                <textarea
                  rows={3}
                  value={form.challenge}
                  onChange={(e) => setField('challenge', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Our Technical Solution</label>
                <textarea
                  rows={3}
                  value={form.solution}
                  onChange={(e) => setField('solution', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Tech Stack (comma-separated)</label>
                <input
                  type="text"
                  value={form.techText}
                  onChange={(e) => setField('techText', e.target.value)}
                  placeholder="Next.js, Go, Kubernetes, PostgreSQL"
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Key Deliverables (one per line)</label>
                <textarea
                  rows={4}
                  value={form.deliverablesText}
                  onChange={(e) => setField('deliverablesText', e.target.value)}
                  placeholder="Distributed microservice mesh&#10;Real-time analytics portal"
                  className={inputCls}
                />
              </div>
            </>
          )}

          {/* ==================== SAAS PRODUCTS FORM ==================== */}
          {section === 'products' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Product Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        name: val,
                        id: !isEditing && !prev.idTouched ? slugify(val) : prev.id,
                      }));
                    }}
                    placeholder="AetherFlow OS"
                    className={inputCls}
                    required
                  />
                </div>
                <div>
                  <label className={labelCls}>URL Slug (ID)</label>
                  <input
                    type="text"
                    value={form.id}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, id: slugify(e.target.value), idTouched: true }))
                    }
                    placeholder="aetherflow"
                    className={`${inputCls} font-mono text-xs`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Badge Label</label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setField('badge', e.target.value)}
                    placeholder="ENTERPRISE SAAS"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Visit Product URL (optional)</label>
                  <input
                    type="url"
                    value={form.visitUrl}
                    onChange={(e) => setField('visitUrl', e.target.value)}
                    placeholder="https://app.yourproduct.com"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Tagline</label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setField('tagline', e.target.value)}
                  placeholder="Autonomous Multi-Cloud Kubernetes Orchestrator"
                  className={inputCls}
                />
              </div>

              <AdminImageField
                label="Product Preview Image"
                value={form.previewImg}
                onChange={(val) => setField('previewImg', val)}
                token={token}
              />

              <div>
                <label className={labelCls}>Accent Color</label>
                <div className="flex flex-wrap items-center gap-2">
                  {ACCENT_PRESETS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setField('accent', hex)}
                      className={`w-8 h-8 rounded-lg border-2 cursor-pointer transition-transform ${
                        form.accent === hex ? 'border-white scale-110' : 'border-slate-700'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                  <input
                    type="text"
                    value={form.accent}
                    onChange={(e) => setField('accent', e.target.value)}
                    className="w-28 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Product Overview &amp; Functionality</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setField('description', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Industry Problem Solved / Architecture</label>
                <textarea
                  rows={3}
                  value={form.architecture}
                  onChange={(e) => setField('architecture', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Tech Stack (comma-separated)</label>
                <input
                  type="text"
                  value={form.techText}
                  onChange={(e) => setField('techText', e.target.value)}
                  placeholder="Go, Kubernetes, Next.js, Docker"
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Key Features (one per line)</label>
                <textarea
                  rows={4}
                  value={form.featuresText}
                  onChange={(e) => setField('featuresText', e.target.value)}
                  placeholder="Multi-cloud failover&#10;Zero-trust mTLS security mesh"
                  className={inputCls}
                />
              </div>
            </>
          )}

          {/* ==================== TESTIMONIALS FORM ==================== */}
          {section === 'testimonials' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Client Name *</label>
                  <input
                    type="text"
                    value={form.author}
                    onChange={(e) => setField('author', e.target.value)}
                    placeholder="David Sterling"
                    className={inputCls}
                    required
                  />
                </div>
                <div>
                  <label className={labelCls}>Role / Title</label>
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setField('role', e.target.value)}
                    placeholder="Chief Technology Officer"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Company</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setField('company', e.target.value)}
                    placeholder="Apex Global FinTech"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Achievement Highlight Pill</label>
                  <input
                    type="text"
                    value={form.metric}
                    onChange={(e) => setField('metric', e.target.value)}
                    placeholder="3.2x Revenue Velocity"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Star Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setField('rating', star)}
                      className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-400/60 cursor-pointer"
                      aria-label={`${star} stars`}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= form.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <AdminImageField
                label="Client Avatar"
                value={form.avatar}
                onChange={(val) => setField('avatar', val)}
                token={token}
                compact
              />

              <div>
                <label className={labelCls}>Testimonial Quote *</label>
                <textarea
                  rows={4}
                  value={form.quote}
                  onChange={(e) => setField('quote', e.target.value)}
                  placeholder="Write the client's testimonial..."
                  className={inputCls}
                  required
                />
              </div>
            </>
          )}

          {/* ==================== SERVICES FORM ==================== */}
          {section === 'services' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Order Number</label>
                  <input
                    type="text"
                    value={form.number}
                    onChange={(e) => setField('number', e.target.value)}
                    placeholder="01"
                    className={`${inputCls} font-mono`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Service Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        name: val,
                        id: !isEditing && !prev.idTouched ? slugify(val) : prev.id,
                      }));
                    }}
                    placeholder="Web Development"
                    className={inputCls}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Tagline Pill</label>
                  <input
                    type="text"
                    value={form.tagline}
                    onChange={(e) => setField('tagline', e.target.value)}
                    placeholder="Modern Web Architecture"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Icon</label>
                  <select
                    value={form.iconName}
                    onChange={(e) => setField('iconName', e.target.value)}
                    className={inputCls}
                  >
                    {SERVICE_ICONS.map((icon) => (
                      <option key={icon} value={icon} className="bg-slate-950">
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelCls}>Accent Color</label>
                <div className="flex flex-wrap items-center gap-2">
                  {ACCENT_PRESETS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setField('color', hex)}
                      className={`w-8 h-8 rounded-lg border-2 cursor-pointer ${
                        form.color === hex ? 'border-white scale-110' : 'border-slate-700'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                  <input
                    type="text"
                    value={form.color}
                    onChange={(e) => setField('color', e.target.value)}
                    className="w-28 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Showcase Headline</label>
                <input
                  type="text"
                  value={form.headline}
                  onChange={(e) => setField('headline', e.target.value)}
                  placeholder="High-Performance Next.js & React Web Platforms"
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Overview Description</label>
                <textarea
                  rows={3}
                  value={form.overview}
                  onChange={(e) => setField('overview', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Key Bullet Points (one per line)</label>
                <textarea
                  rows={4}
                  value={form.pointsText}
                  onChange={(e) => setField('pointsText', e.target.value)}
                  className={inputCls}
                />
              </div>
            </>
          )}

          {/* ==================== FAQS FORM ==================== */}
          {section === 'faqs' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setField('category', e.target.value)}
                    className={inputCls}
                  >
                    <option value="engagement" className="bg-slate-950">
                      Engagement &amp; Pricing
                    </option>
                    <option value="architecture" className="bg-slate-950">
                      Tech Stack &amp; Systems
                    </option>
                    <option value="delivery" className="bg-slate-950">
                      Delivery &amp; Security
                    </option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Badge Tag</label>
                  <input
                    type="text"
                    value={form.tag}
                    onChange={(e) => setField('tag', e.target.value)}
                    placeholder="Engagement"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Question *</label>
                <input
                  type="text"
                  value={form.question}
                  onChange={(e) => setField('question', e.target.value)}
                  placeholder="What engagement models do you offer?"
                  className={inputCls}
                  required
                />
              </div>

              <div>
                <label className={labelCls}>Detailed Answer *</label>
                <textarea
                  rows={5}
                  value={form.answer}
                  onChange={(e) => setField('answer', e.target.value)}
                  placeholder="Write a clear, helpful response..."
                  className={inputCls}
                  required
                />
              </div>
            </>
          )}

          {/* Sticky Footer Actions */}
          <div className="pt-4 mt-auto border-t border-slate-800/80 flex items-center justify-end gap-3 sticky bottom-0 bg-[#040917] pb-1">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#00A7E1] to-[#00E5FF] text-slate-950 font-bold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-[#00A7E1]/30 transition-all cursor-pointer disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Live...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>{isEditing ? 'Save Changes' : 'Publish Live'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
