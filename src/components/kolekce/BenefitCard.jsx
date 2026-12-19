import React from 'react';

// Karta Benefit z design systému s ikonou kapky ze sady značky.
export default function BenefitCard({ code, title, text }) {
  return (
    <div className="ds-card-benefit">
      <div className="ico">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3c3 4 5 6.5 5 9.5A5 5 0 0 1 7 12.5C7 9.5 9 7 12 3z" />
        </svg>
      </div>
      <div className="code">// {code}</div>
      {title && <h3>{title}</h3>}
      <p>{text}</p>
    </div>
  );
}