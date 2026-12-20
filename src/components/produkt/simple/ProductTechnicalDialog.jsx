import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import PdSpecs from '@/components/produkt/new/PdSpecs';
import './productTechnical.css';

export default function ProductTechnicalDialog({ product, apiRef, onInquiry }) {
  const ref = useRef(null);
  const closeButton = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    const open = (source) => {
      if (!ref.current || ref.current.open) return;
      trigger.current = source instanceof HTMLElement ? source : null;
      ref.current.showModal();
      closeButton.current?.focus();
    };
    apiRef.current = open;
    const onHash = () => {
      if (['#parametry', '#technicke-informace'].includes(window.location.hash)) open();
    };
    onHash();
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      apiRef.current = null;
    };
  }, [apiRef, product.slug]);

  const restore = () => {
    const previous = trigger.current;
    trigger.current = null;
    if (previous?.isConnected) previous.focus({ preventScroll: true });
  };

  const inquire = () => {
    trigger.current = null;
    ref.current?.close();
    requestAnimationFrame(() => onInquiry?.());
  };

  return (
    <dialog
      ref={ref}
      id="technicke-informace"
      aria-labelledby="product-tech-title"
      aria-describedby="product-tech-description"
      className="product-tech-dialog"
      onClose={restore}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) ref.current.close();
      }}
    >
      <div className="product-tech-layout">
        <header className="product-tech-header">
          <div>
            <p className="product-tech-eyebrow">{product.name}</p>
            <h2 id="product-tech-title">Technické informace</h2>
            <p id="product-tech-description">Konstrukce, provoz a dostupná provedení.</p>
          </div>
          <button ref={closeButton} type="button" className="product-tech-close" aria-label="Zavřít technické informace" onClick={() => ref.current.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="product-tech-scroll">
          <PdSpecs product={product} compact />
        </div>
        {onInquiry && <footer className="product-tech-footer"><button type="button" className="ds-btn-primary-dark" onClick={inquire}>Připravit poptávku</button></footer>}
      </div>
    </dialog>
  );
}