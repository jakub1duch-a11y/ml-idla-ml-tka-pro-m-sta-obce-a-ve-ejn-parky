import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import StarRow from '@/components/reviews/StarRow';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Review.filter({ published: true }, '-created_date', 9).
    then((items) => setReviews((items || []).filter(r => r.published === true && Number.isFinite(r.rating) && r.rating >= 1 && r.rating <= 5 && String(r.comment || "").trim()))).
    catch(() => {}).
    finally(() => setLoading(false));
  }, []);

  if (loading || reviews.length === 0) return null;

  const avg = reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length;

  return (
    <section id="recenze" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
        <div>
          <p className="text-xs font-mono tracking-widest uppercase mb-3 text-[hsl(var(--card-foreground))]">Recenze</p>
          <h2 className="text-xl lg:text-2xl text-[hsl(var(--foreground))]" style={{ fontWeight: 700, letterSpacing: '-0.03em' }}>
            Co o nás říkají zákazníci
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-3xl text-[hsl(var(--foreground))]" style={{ fontWeight: 800 }}>{avg.toFixed(1)}</span>
          <div>
            <StarRow rating={avg} size={16} />
            <p className="text-xs font-mono mt-1 text-[hsl(var(--foreground))]">{reviews.length} {reviews.length === 1 ? 'zobrazená recenze' : reviews.length < 5 ? 'zobrazené recenze' : 'zobrazených recenzí'}</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {reviews.map((r, i) =>
        <motion.div key={r.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
        className="h-full rounded-2xl border border-[#D5E6EC] bg-white p-5 shadow-[0_12px_38px_rgba(7,31,49,.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#88C9E2] hover:shadow-[0_16px_42px_rgba(7,31,49,.09)] sm:p-6">
            <StarRow rating={r.rating} />
            <p className="text-sm leading-relaxed font-light mt-4 mb-5 text-[#405A6D]">"{r.comment}"</p>
            <div>
              <p className="font-medium text-lg text-[#092D43]">{r.customer_name}</p>
              {(r.company || r.location) &&
            <p className="text-xs text-[#5B7282] mt-0.5">{[r.company, r.location].filter(Boolean).join(' · ')}</p>
            }
            </div>
          </motion.div>
        )}
      </div>
    </section>);

}