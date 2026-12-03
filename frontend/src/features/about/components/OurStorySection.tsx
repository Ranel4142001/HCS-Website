import React from 'react';
import { STORY } from '../content/about';
import './OurStorySection.css';

export function OurStorySection() {
  return (
    <section className="sol-section">
      <div className="container sol-split">
        <div className="sol-split-head story-head reveal-stagger">
          <p className="story-eyebrow">{STORY.eyebrow}</p>
          <h2 className="sol-block-title">{STORY.title}</h2>
          <p className="story-mission">{STORY.mission}</p>
        </div>
        {/* The last paragraph is our answer to the problem, so it gets the highlighted box */}
        <div className="story-card">
          {STORY.paragraphs.map((p, i) => (
            <p
              key={p.slice(0, 24)}
              className={`sol-desc-text${i === STORY.paragraphs.length - 1 ? ' story-answer' : ''}`}
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurStorySection;
