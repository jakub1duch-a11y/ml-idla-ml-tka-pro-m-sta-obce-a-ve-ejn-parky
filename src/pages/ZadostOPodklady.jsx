import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { setSEO } from '@/lib/seo';
import DocumentRequestForm from '@/components/documents/DocumentRequestForm';

export default function ZadostOPodklady() {
  const [params] = useSearchParams();
  useEffect(() => {
    setSEO({ title: 'Žádost o technické podklady | MLŽIDLA.cz', description: 'Vyžádejte si technické listy, výkresy a montážní dokumentaci pro konkrétní produkt a projekt.', canonicalPath: '/zadost-o-podklady' });
  }, []);
  const initialValues = {
    name: '', email: '', phone: '', company: '', consent: false, details: '',
    product: (params.get('produkt') || '').slice(0, 200),
    document: (params.get('dokument') || params.get('zprava') || '').slice(0, 1000),
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#eaf6f8] via-background to-background px-5 pb-20 pt-[calc(var(--site-header-height)+1rem)] text-foreground sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link to="/ke-stazeni" className="text-sm font-semibold text-primary underline underline-offset-4">Přehled podkladů</Link>
        <header className="mb-6 mt-4 max-w-3xl">
          <h1 className="font-heading text-3xl sm:text-4xl">Žádost o technické podklady</h1>
          <p className="mt-4 text-muted-foreground">Napište, jaké dokumenty potřebujete. Technické listy, výkresy a montážní podklady poskytujeme individuálně podle produktu a účelu použití.</p>
        </header>
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <DocumentRequestForm key={params.toString()} initialValues={initialValues} />
          <aside className="space-y-5 rounded-2xl border border-[#d6e8ed] bg-white p-5 text-[#102b3a] sm:p-6">
            <h2 className="font-heading text-xl">Podklady pro váš projekt</h2>
            <ol className="space-y-4 text-sm leading-6">
              <li><strong>01 · Vyberte produkt</strong><br/>Uveďte model nebo popište zamýšlený prostor.</li>
              <li><strong>02 · Upřesněte dokumentaci</strong><br/>Technický list, rozměrový výkres, kotvení nebo montážní podklady.</li>
              <li><strong>03 · Individuální vyřízení</strong><br/>Podklady posoudíme podle konkrétního výrobku a účelu.</li>
            </ol>
            <div className="border-t border-slate-200 pt-4 text-sm">
              <p>Potřebujete také cenovou nabídku?</p>
              <Link to="/poptavka" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-[#007b92] underline underline-offset-4">Přejít na poptávku →</Link>
              <Link to="/katalog-mlzitek" className="block font-semibold text-[#007b92] underline underline-offset-4">Prohlédnout katalog</Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}