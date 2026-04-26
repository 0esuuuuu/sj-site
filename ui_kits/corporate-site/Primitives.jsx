/* global React */
const { useState } = React;

// === Eyebrow: short EN label with gold dash ===
function Eyebrow({ children, onDark = false, className = '' }) {
  return (
    <span className={`sj-eyebrow ${onDark ? 'sj-eyebrow--dark' : ''} ${className}`}>
      <span className="sj-eyebrow__dash" />
      {children}
    </span>
  );
}

// === SectionHeading: eyebrow + KR headline pair ===
function SectionHeading({ eyebrow, title, onDark = false, align = 'left' }) {
  return (
    <div className={`sj-secheading sj-secheading--${align}`}>
      <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
      <h2 className={`sj-secheading__title ${onDark ? 'sj-secheading__title--dark' : ''}`}>{title}</h2>
    </div>
  );
}

// === Button ===
function Button({ children, variant = 'primary', size = 'md', onClick, arrow = false, type = 'button', disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`sj-btn sj-btn--${variant} sj-btn--${size}`}
    >
      <span>{children}</span>
      {arrow && <span className="sj-btn__arrow">→</span>}
    </button>
  );
}

// === Stat (number + label) ===
function Stat({ value, suffix, label, onDark = false }) {
  return (
    <div className={`sj-stat ${onDark ? 'sj-stat--dark' : ''}`}>
      <div className="sj-stat__num">
        {value}<span className="sj-stat__suffix">{suffix}</span>
      </div>
      <div className="sj-stat__label">{label}</div>
    </div>
  );
}

window.SJ = window.SJ || {};
Object.assign(window.SJ, { Eyebrow, SectionHeading, Button, Stat });
