import React from 'react';
import Icon from '@/shared/components/ui/Icon';
import { PRINCIPLES } from '../content/about';
import './PrinciplesSection.css';

export function PrinciplesSection() {
  return (
    <section className="sol-section sol-section--tint">
      <div className="container">
        <h2 className="sol-block-title principle-title">How we work</h2>
        <ul className="sol-steps principle-cards reveal-stagger">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="sol-step principle-card">
              <span className="principle-icon" aria-hidden="true">
                <Icon name={p.icon} size={22} strokeWidth={2} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default PrinciplesSection;
