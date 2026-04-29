'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import ImgPlaceholder from '@/components/ImgPlaceholder';
import Btn from '@/components/Btn';
import Card from '@/components/Card';

const product = {
  title: 'Cinematic LUT Pack Vol.1',
  category: 'LUTs',
  price: '$29',
  originalPrice: '$49',
  rating: 4.9,
  reviews: 342,
  description: 'A professional-grade collection of 25 cinematic LUTs designed for photo and video work. Compatible with Lightroom, Photoshop, DaVinci Resolve, Premiere Pro, and Final Cut Pro.',
  includes: ['25 .cube LUT files', 'Compatible: LR, PS, FCPX, Premiere, Resolve', 'PDF installation guide', 'Lifetime updates'],
  tags: ['LUTs', 'Cinematic', 'Color Grading', 'Video Editing'],
};

const related = [
  { id: 2, title: 'Portrait Presets', category: 'Presets', price: '$19' },
  { id: 3, title: 'Film Grain Overlays', category: 'Overlays', price: '$15' },
  { id: 4, title: 'Moody Bundle', category: 'Bundles', price: '$39' },
];

export default function ProductDetailPage() {
  const reduced = useReducedMotion();
  const { id } = useParams();

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ borderBottom: '1px solid var(--color-outline-variant)', padding: '12px 0', background: 'var(--color-surface-container-low)' }}>
        <div className="container">
          <p style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>
            <Link href="/">Home</Link> / <Link href="/store">Store</Link> / <span style={{ color: 'var(--color-on-surface)' }}>{product.title}</span>
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="container" style={{ padding: 'var(--spacing-xl) var(--spacing-gutter)', display: 'grid', gridTemplateColumns: '1fr 400px', gap: 'var(--spacing-xl)' }}>

        {/* Left: images */}
        <div>
          <ViewportMotion>
            <ImgPlaceholder height={500} label="Hero Image" style={{ marginBottom: 'var(--spacing-sm)' }} />
          </ViewportMotion>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--spacing-sm)' }}>
            {[1, 2, 3, 4].map(n => (
              <ViewportMotion key={n} delay={n * 0.05}>
                <ImgPlaceholder height={100} label={`Preview ${n}`} />
              </ViewportMotion>
            ))}
          </div>
        </div>

        {/* Right: details */}
        <div>
          <ViewportMotion>
            <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '0.5rem' }}>{product.category}</p>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{product.title}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: 'var(--spacing-md)', paddingBottom: 'var(--spacing-md)', borderBottom: '1px solid var(--color-outline-variant)' }}>
              <span style={{ fontSize: '2rem', fontWeight: 700 }}>{product.price}</span>
              <span style={{ textDecoration: 'line-through', color: 'var(--color-on-surface-variant)' }}>{product.originalPrice}</span>
              <span className="label-caps" style={{ padding: '4px 10px', border: '1px solid var(--color-outline)', fontSize: '0.65rem' }}>Sale</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-md)' }}>
              <span style={{ fontWeight: 700 }}>{product.rating}</span>
              <span style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>({product.reviews} reviews)</span>
            </div>

            <p style={{ color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-md)', lineHeight: 1.7 }}>{product.description}</p>

            <div style={{ marginBottom: 'var(--spacing-md)', padding: 'var(--spacing-md)', border: '1px solid var(--color-outline-variant)' }}>
              <p className="label-caps" style={{ marginBottom: '0.75rem', color: 'var(--color-on-surface-variant)' }}>What&apos;s Included</p>
              {product.includes.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '4px 0', fontSize: '0.875rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.65rem' }}>✓</span> {item}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: 'var(--spacing-md)' }}>
              <Btn variant="primary" style={{ width: '100%', justifyContent: 'center' }}>Buy Now — {product.price}</Btn>
              <Btn variant="outline" style={{ width: '100%', justifyContent: 'center' }}>Add to Cart</Btn>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {product.tags.map(tag => (
                <span key={tag} className="label-caps" style={{ padding: '4px 10px', border: '1px solid var(--color-outline-variant)', fontSize: '0.65rem', color: 'var(--color-on-surface-variant)' }}>{tag}</span>
              ))}
            </div>
          </ViewportMotion>
        </div>
      </div>

      {/* Related */}
      <section style={{ padding: 'var(--spacing-xl) 0', borderTop: '1px solid var(--color-outline-variant)', background: 'var(--color-surface-container-low)' }}>
        <div className="container">
          <ViewportMotion>
            <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Related Assets</h2>
          </ViewportMotion>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-md)' }}>
            {related.map((item, i) => (
              <ViewportMotion key={item.id} delay={i * 0.09}>
                <Card>
                  <ImgPlaceholder height={160} label={item.category} />
                  <div style={{ marginTop: 'var(--spacing-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ fontSize: '0.875rem' }}>{item.title}</h4>
                      <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.65rem' }}>{item.category}</p>
                    </div>
                    <Link href={`/store/${item.id}`}>
                      <motion.span style={{ fontWeight: 700 }} whileHover={reduced ? undefined : { x: 3 }}>{item.price} →</motion.span>
                    </Link>
                  </div>
                </Card>
              </ViewportMotion>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
