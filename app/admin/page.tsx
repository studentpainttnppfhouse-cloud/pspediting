'use client';
import { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import Btn from '@/components/Btn';
import ImgPlaceholder from '@/components/ImgPlaceholder';

const inputStyle = {
  width: '100%', padding: '12px', border: '1px solid var(--color-outline-variant)',
  background: 'transparent', fontFamily: 'var(--font-sans)', fontSize: '0.875rem',
  outline: 'none',
};
const labelStyle = {
  display: 'block', fontSize: '0.75rem', fontWeight: 600 as const,
  letterSpacing: '0.05em', textTransform: 'uppercase' as const,
  marginBottom: '0.5rem', color: 'var(--color-on-surface-variant)',
};

const categories = ['LUTs', 'Presets', 'Overlays', 'Templates', 'Bundles'];
const compatibility = ['Lightroom', 'Photoshop', 'Premiere Pro', 'DaVinci Resolve', 'Final Cut Pro', 'Capture One'];

const recentUploads = [
  { title: 'Urban Chrome LUTs', category: 'LUTs', date: 'Apr 29, 2026', status: 'Published' },
  { title: 'Golden Hour Presets', category: 'Presets', date: 'Apr 27, 2026', status: 'Published' },
  { title: 'Grain Texture Pack', category: 'Overlays', date: 'Apr 25, 2026', status: 'Draft' },
];

export default function AdminUploadPage() {
  const reduced = useReducedMotion();
  const [dragging, setDragging] = useState(false);
  const [success, setSuccess] = useState(false);

  return (
    <div>
      <section style={{ padding: 'var(--spacing-lg) 0', borderBottom: '1px solid var(--color-outline-variant)', background: 'var(--color-surface-container-lowest)' }}>
        <div className="container">
          <ViewportMotion>
            <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '0.5rem' }}>Admin Panel</p>
            <h1>Upload Assets</h1>
          </ViewportMotion>
        </div>
      </section>

      <div className="container" style={{ padding: 'var(--spacing-xl) var(--spacing-gutter)', display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--spacing-xl)' }}>

        {/* Upload Form */}
        <div>
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div key="success"
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ textAlign: 'center', padding: 'var(--spacing-xl) 0' }}
              >
                <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>✓</div>
                <h2 style={{ marginBottom: '0.75rem' }}>Asset Uploaded</h2>
                <p style={{ color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-md)' }}>Your asset has been submitted for review.</p>
                <Btn variant="outline" onClick={() => setSuccess(false)}>Upload Another</Btn>
              </motion.div>
            ) : (
              <motion.div key="form"
                initial={reduced ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)', y: 10 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Drop zone */}
                <ViewportMotion>
                  <motion.div
                    style={{
                      border: `2px dashed ${dragging ? 'var(--color-primary)' : 'var(--color-outline-variant)'}`,
                      padding: 'var(--spacing-xl)', textAlign: 'center', marginBottom: 'var(--spacing-md)',
                      background: dragging ? 'var(--color-surface-container)' : 'transparent',
                      cursor: 'pointer', transition: 'background 0.2s',
                    }}
                    onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={() => setDragging(false)}
                  >
                    <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>↑</div>
                    <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Drop files here</p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-sm)' }}>
                      .zip, .cube, .lrtemplate, .xmp — max 500MB
                    </p>
                    <Btn variant="outline">Browse Files</Btn>
                  </motion.div>
                </ViewportMotion>

                <div style={{ display: 'grid', gap: 'var(--spacing-sm)' }}>
                  <ViewportMotion delay={0.05}>
                    <div>
                      <label style={labelStyle}>Asset Title</label>
                      <input style={inputStyle} placeholder="e.g. Cinematic LUT Pack Vol.2" />
                    </div>
                  </ViewportMotion>

                  <ViewportMotion delay={0.1}>
                    <div>
                      <label style={labelStyle}>Description</label>
                      <textarea style={{ ...inputStyle, height: 100, resize: 'vertical' }} placeholder="Describe what's included..." />
                    </div>
                  </ViewportMotion>

                  <ViewportMotion delay={0.15}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
                      <div>
                        <label style={labelStyle}>Category</label>
                        <select style={inputStyle}>
                          {categories.map(c => <option key={c}>{c}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle}>Price ($)</label>
                        <input style={inputStyle} type="number" placeholder="29" min={0} />
                      </div>
                    </div>
                  </ViewportMotion>

                  <ViewportMotion delay={0.2}>
                    <div>
                      <label style={labelStyle}>Compatibility</label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                        {compatibility.map(app => (
                          <label key={app} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer', fontSize: '0.875rem', padding: '4px 10px', border: '1px solid var(--color-outline-variant)' }}>
                            <input type="checkbox" style={{ accentColor: 'var(--color-primary)' }} /> {app}
                          </label>
                        ))}
                      </div>
                    </div>
                  </ViewportMotion>

                  <ViewportMotion delay={0.25}>
                    <div>
                      <label style={labelStyle}>Cover Image</label>
                      <ImgPlaceholder height={200} label="Cover Image" />
                    </div>
                  </ViewportMotion>

                  <ViewportMotion delay={0.3}>
                    <div style={{ display: 'flex', gap: '0.75rem', paddingTop: 'var(--spacing-sm)' }}>
                      <Btn variant="outline">Save Draft</Btn>
                      <Btn variant="primary" type="submit" onClick={() => setSuccess(true)}>Publish Asset</Btn>
                    </div>
                  </ViewportMotion>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Recent Uploads */}
        <aside>
          <ViewportMotion>
            <h3 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--color-outline-variant)' }}>Recent Uploads</h3>
            {recentUploads.map((item, i) => (
              <ViewportMotion key={item.title} delay={i * 0.09}>
                <div style={{ padding: '12px 0', borderBottom: '1px solid var(--color-outline-variant)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{item.title}</span>
                    <span className="label-caps" style={{
                      fontSize: '0.6rem', padding: '2px 8px', border: '1px solid',
                      borderColor: item.status === 'Published' ? 'var(--color-primary)' : 'var(--color-outline-variant)',
                      color: item.status === 'Published' ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
                    }}>{item.status}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <span className="label-caps" style={{ fontSize: '0.6rem', color: 'var(--color-on-surface-variant)' }}>{item.category}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{item.date}</span>
                  </div>
                </div>
              </ViewportMotion>
            ))}
          </ViewportMotion>
        </aside>
      </div>
    </div>
  );
}
