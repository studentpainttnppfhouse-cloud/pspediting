'use client';
import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import Btn from '@/components/Btn';
import ImgPlaceholder from '@/components/ImgPlaceholder';
import { useProducts, createProduct, updateProduct, deleteProduct } from '@/hooks/useProducts';
import type { Product } from '@/lib/db';

const inputStyle: React.CSSProperties = { width: '100%', padding: '10px 12px', border: '1px solid var(--color-outline-variant)', background: 'transparent', fontFamily: 'var(--font-sans)', fontSize: '0.875rem', outline: 'none' };
const labelStyle: React.CSSProperties = { display: 'block', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem', color: 'var(--color-on-surface-variant)' };

const categories = ['LUTs', 'Presets', 'Overlays', 'Templates', 'Bundles'];
const compatibility = ['Lightroom', 'Photoshop', 'Premiere Pro', 'DaVinci Resolve', 'Final Cut Pro', 'Capture One'];
const adminSections = ['Products', 'Orders', 'Analytics', 'Settings'];

type EditingProduct = Partial<Product> & { tags_input?: string };

function ProductForm({ initial, onSave, onCancel }: { initial?: Product | null; onSave: () => void; onCancel: () => void }) {
  const reduced = useReducedMotion();
  const [form, setForm] = useState<EditingProduct>({
    title: initial?.title ?? '',
    category: initial?.category ?? 'Presets',
    price: initial?.price ?? 0,
    description: initial?.description ?? '',
    tags_input: initial?.tags?.join(', ') ?? '',
    compatibility: initial?.compatibility ?? [],
    status: initial?.status ?? 'draft',
    featured: initial?.featured ?? false,
  });
  const [saving, setSaving] = useState(false);
  const [dragging, setDragging] = useState(false);

  const set = (k: keyof EditingProduct, v: unknown) => setForm(f => ({ ...f, [k]: v }));

  const toggleCompat = (app: string) => {
    const cur = form.compatibility ?? [];
    set('compatibility', cur.includes(app) ? cur.filter(c => c !== app) : [...cur, app]);
  };

  const handleSave = async (status: 'draft' | 'published') => {
    setSaving(true);
    const payload = { ...form, status, tags: (form.tags_input ?? '').split(',').map(t => t.trim()).filter(Boolean) };
    delete payload.tags_input;
    if (initial?.id) await updateProduct(initial.id, payload);
    else await createProduct(payload);
    setSaving(false);
    onSave();
  };

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)', y: 10 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, filter: 'blur(4px)', y: -6 }}
      transition={{ duration: 0.3 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)', paddingBottom: 'var(--spacing-sm)', borderBottom: '1px solid var(--color-outline-variant)' }}>
        <h2 style={{ fontSize: '1.25rem' }}>{initial ? 'Edit Product' : 'New Product'}</h2>
        <button type="button" onClick={onCancel} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--color-on-surface-variant)' }}>×</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 'var(--spacing-lg)' }}>
        <div style={{ display: 'grid', gap: 'var(--spacing-sm)' }}>
          <div><label style={labelStyle}>Title *</label><input style={inputStyle} value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Cinematic LUT Pack Vol.2" /></div>
          <div><label style={labelStyle}>Description</label><textarea style={{ ...inputStyle, height: 100, resize: 'vertical' }} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe what's included..." /></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
            <div>
              <label style={labelStyle}>Category</label>
              <select style={inputStyle} value={form.category} onChange={e => set('category', e.target.value)}>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div><label style={labelStyle}>Price ($)</label><input style={inputStyle} type="number" min={0} step={0.01} value={form.price} onChange={e => set('price', parseFloat(e.target.value))} /></div>
          </div>
          <div><label style={labelStyle}>Tags (comma-separated)</label><input style={inputStyle} value={form.tags_input} onChange={e => set('tags_input', e.target.value)} placeholder="Cinematic, LUT, Color Grade" /></div>
          <div>
            <label style={labelStyle}>Compatible Apps</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
              {compatibility.map(app => (
                <label key={app} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer', fontSize: '0.875rem', padding: '4px 10px', border: `1px solid ${(form.compatibility ?? []).includes(app) ? 'var(--color-primary)' : 'var(--color-outline-variant)'}` }}>
                  <input type="checkbox" checked={(form.compatibility ?? []).includes(app)} onChange={() => toggleCompat(app)} style={{ accentColor: 'var(--color-primary)' }} /> {app}
                </label>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }}>
              <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)} style={{ accentColor: 'var(--color-primary)' }} />
              Featured on homepage
            </label>
          </div>
        </div>

        {/* Right column */}
        <div>
          <label style={labelStyle}>Cover Image</label>
          <motion.div
            style={{ border: `2px dashed ${dragging ? 'var(--color-primary)' : 'var(--color-outline-variant)'}`, padding: 'var(--spacing-md)', textAlign: 'center', marginBottom: 'var(--spacing-sm)', cursor: 'pointer', background: dragging ? 'var(--color-surface-container)' : 'transparent' }}
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={() => setDragging(false)}
          >
            <ImgPlaceholder height={160} label="Cover Image" />
            <p style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', marginTop: '0.5rem' }}>Drop image here</p>
          </motion.div>

          <label style={labelStyle}>Download File</label>
          <motion.div
            style={{ border: `2px dashed ${dragging ? 'var(--color-primary)' : 'var(--color-outline-variant)'}`, padding: 'var(--spacing-md)', textAlign: 'center', cursor: 'pointer' }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>↑</div>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>.zip, .cube, .xmp — max 500MB</p>
          </motion.div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'var(--spacing-md)', paddingTop: 'var(--spacing-md)', borderTop: '1px solid var(--color-outline-variant)' }}>
        <Btn variant="outline" onClick={onCancel}>Cancel</Btn>
        <Btn variant="outline" onClick={() => handleSave('draft')} disabled={saving}>Save Draft</Btn>
        <Btn variant="primary" onClick={() => handleSave('published')} disabled={saving}>{saving ? 'Saving…' : 'Publish'}</Btn>
      </div>
    </motion.div>
  );
}

export default function AdminPage() {
  const reduced = useReducedMotion();
  const { products, loading, refetch } = useProducts({ status: 'all' });
  const [section, setSection] = useState('Products');
  const [editing, setEditing] = useState<Product | null | 'new'>('new' as unknown as null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleEdit = (p: Product) => { setEditing(p); setShowForm(true); };
  const handleNew = () => { setEditing(null); setShowForm(true); };
  const handleSaved = () => { setShowForm(false); refetch(); };
  const handleDelete = async (id: string) => { await deleteProduct(id); setDeleteConfirm(null); refetch(); };
  const handleTogglePublish = async (p: Product) => {
    await updateProduct(p.id, { status: p.status === 'published' ? 'draft' : 'published' });
    refetch();
  };

  const published = products.filter(p => p.status === 'published').length;
  const drafts = products.filter(p => p.status === 'draft').length;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: 'calc(100vh - 64px)' }}>
      {/* Sidebar */}
      <aside style={{ borderRight: '1px solid var(--color-outline-variant)', padding: 'var(--spacing-lg) 0', background: 'var(--color-surface-container-low)' }}>
        <div style={{ padding: '0 var(--spacing-md)' }}>
          <p className="label-caps" style={{ fontSize: '0.6rem', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-sm)' }}>Admin Panel</p>
          <nav>
            {adminSections.map((s, i) => (
              <motion.div key={s}
                style={{ padding: '10px 12px', marginBottom: '2px', cursor: 'pointer', background: section === s ? 'var(--color-surface-container-highest)' : 'transparent', borderLeft: section === s ? '2px solid var(--color-primary)' : '2px solid transparent', fontSize: '0.875rem', fontWeight: section === s ? 600 : 400 }}
                onClick={() => setSection(s)}
                whileHover={reduced ? undefined : { x: section === s ? 0 : 3 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >{s}</motion.div>
            ))}
          </nav>
          <div style={{ marginTop: 'var(--spacing-lg)', padding: 'var(--spacing-md)', border: '1px solid var(--color-outline-variant)', background: 'var(--color-surface-container-lowest)' }}>
            <p className="label-caps" style={{ fontSize: '0.6rem', color: 'var(--color-on-surface-variant)', marginBottom: '0.5rem' }}>Quick Stats</p>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{products.length}</div>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>Total products</p>
            <div style={{ marginTop: '0.5rem', display: 'flex', gap: '1rem', fontSize: '0.75rem' }}>
              <span style={{ color: 'var(--color-primary)' }}>{published} live</span>
              <span style={{ color: 'var(--color-on-surface-variant)' }}>{drafts} draft</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div style={{ padding: 'var(--spacing-lg) var(--spacing-xl)' }}>
        <AnimatePresence mode="wait">
          {showForm ? (
            <motion.div key="form"
              initial={reduced ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)', y: 10 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, filter: 'blur(4px)', y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <ProductForm
                initial={editing as Product | null}
                onSave={handleSaved}
                onCancel={() => setShowForm(false)}
              />
            </motion.div>
          ) : (
            <motion.div key="list"
              initial={reduced ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)', y: 10 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, filter: 'blur(4px)', y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-lg)' }}>
                <div>
                  <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Products</h1>
                  <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>
                    Manage your assets — changes reflect on both storefronts instantly
                  </p>
                </div>
                <Btn variant="primary" onClick={handleNew}>+ New Product</Btn>
              </div>

              {/* Stats row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
                {[
                  { label: 'Total Products', value: products.length },
                  { label: 'Published', value: published },
                  { label: 'Drafts', value: drafts },
                  { label: 'Total Revenue', value: `$${products.reduce((s, p) => s + (p.price * p.salesCount), 0).toLocaleString()}` },
                ].map(stat => (
                  <div key={stat.label} style={{ border: '1px solid var(--color-outline-variant)', padding: 'var(--spacing-md)', background: 'var(--color-surface-container-lowest)' }}>
                    <div style={{ fontSize: '1.75rem', fontWeight: 700, lineHeight: 1.1, marginBottom: '0.25rem' }}>{stat.value}</div>
                    <p className="label-caps" style={{ fontSize: '0.6rem', color: 'var(--color-on-surface-variant)' }}>{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Products table */}
              <div style={{ border: '1px solid var(--color-outline-variant)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px 80px 80px 100px 120px', padding: '10px var(--spacing-md)', background: 'var(--color-surface-container)', borderBottom: '1px solid var(--color-outline-variant)' }}>
                  {['Product', 'Category', 'Price', 'Sales', 'Status', 'Actions'].map(h => (
                    <span key={h} className="label-caps" style={{ fontSize: '0.6rem', color: 'var(--color-on-surface-variant)' }}>{h}</span>
                  ))}
                </div>
                {loading ? (
                  <div style={{ padding: 'var(--spacing-lg)', textAlign: 'center', color: 'var(--color-on-surface-variant)' }}>Loading…</div>
                ) : products.map((p, i) => (
                  <ViewportMotion key={p.id} delay={i * 0.03}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px 80px 80px 100px 120px', padding: 'var(--spacing-sm) var(--spacing-md)', alignItems: 'center', borderBottom: i < products.length - 1 ? '1px solid var(--color-outline-variant)' : undefined, background: 'var(--color-surface-container-lowest)' }}>
                      <div>
                        <p style={{ fontWeight: 500, fontSize: '0.875rem' }}>{p.title}</p>
                        {p.featured && <span className="label-caps" style={{ fontSize: '0.6rem', color: 'var(--color-on-surface-variant)' }}>★ Featured</span>}
                      </div>
                      <span className="label-caps" style={{ fontSize: '0.65rem', color: 'var(--color-on-surface-variant)' }}>{p.category}</span>
                      <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>${p.price}</span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>{p.salesCount}</span>
                      <span>
                        <motion.button type="button"
                          onClick={() => handleTogglePublish(p)}
                          style={{ padding: '3px 10px', border: '1px solid', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', fontFamily: 'var(--font-sans)', cursor: 'pointer', borderColor: p.status === 'published' ? 'var(--color-primary)' : 'var(--color-outline-variant)', color: p.status === 'published' ? 'var(--color-primary)' : 'var(--color-on-surface-variant)', background: 'transparent' }}
                          whileHover={reduced ? undefined : { scale: 1.05 }} whileTap={reduced ? undefined : { scale: 0.97 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        >
                          {p.status === 'published' ? 'Live' : 'Draft'}
                        </motion.button>
                      </span>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <motion.button type="button" onClick={() => handleEdit(p)}
                          style={{ padding: '4px 10px', border: '1px solid var(--color-outline-variant)', background: 'transparent', fontSize: '0.65rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-sans)', cursor: 'pointer' }}
                          whileHover={reduced ? undefined : { scale: 1.05 }} whileTap={reduced ? undefined : { scale: 0.97 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 20 }}>Edit</motion.button>
                        <motion.button type="button" onClick={() => setDeleteConfirm(p.id)}
                          style={{ padding: '4px 10px', border: '1px solid var(--color-error)', background: 'transparent', color: 'var(--color-error)', fontSize: '0.65rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-sans)', cursor: 'pointer' }}
                          whileHover={reduced ? undefined : { scale: 1.05 }} whileTap={reduced ? undefined : { scale: 0.97 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 20 }}>Del</motion.button>
                      </div>
                    </div>
                  </ViewportMotion>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete confirm modal */}
        <AnimatePresence>
          {deleteConfirm && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 20 }}
              onClick={() => setDeleteConfirm(null)}
            >
              <motion.div
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, filter: 'blur(4px)', y: -6 }}
                transition={{ duration: 0.3 }}
                style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', padding: 'var(--spacing-lg)', maxWidth: 400, width: '90%' }}
                onClick={e => e.stopPropagation()}
              >
                <h3 style={{ marginBottom: '0.75rem' }}>Delete Product?</h3>
                <p style={{ color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-md)', fontSize: '0.875rem' }}>
                  This will remove the product from both storefronts permanently.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <Btn variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Btn>
                  <Btn variant="primary" style={{ borderColor: 'var(--color-error)', background: 'var(--color-error)' }} onClick={() => handleDelete(deleteConfirm)}>Delete</Btn>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
