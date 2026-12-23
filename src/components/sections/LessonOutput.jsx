'use client';

import { useState } from 'react';
import { Heart, Pizza } from 'lucide-react';

function Pascal() {
  return (
    <div className="lesson-print">
      {[0, 1, 2].map((line) => (
        <span key={line} style={{ '--i': line }}>
          Hello ESI
        </span>
      ))}
    </div>
  );
}

function Likes() {
  const [likes, setLikes] = useState(0);
  return (
    <button type="button" className="lesson-like" onClick={() => setLikes(likes + 1)}>
      <Heart key={likes} data-liked={likes > 0} aria-hidden="true" />
      {likes} {likes === 1 ? 'like' : 'likes'}
    </button>
  );
}

function Request() {
  return (
    <div className="lesson-print">
      <span style={{ '--i': 0 }}>GET /hi</span>
      <span style={{ '--i': 1 }} data-tone="lime">
        200 OK
      </span>
      <span style={{ '--i': 2 }}>Hi there!</span>
    </div>
  );
}

function Centered() {
  return (
    <div className="lesson-page" role="img" aria-label="A box in the middle of a page">
      <span />
    </div>
  );
}

function Site() {
  return (
    <div className="lesson-site" role="img" aria-label="A small pizza shop page with a menu">
      <b style={{ '--i': 0 }}>Pizza shop</b>
      {['Margherita', 'Pepperoni', 'Veggie'].map((name, index) => (
        <span key={name} style={{ '--i': index + 1 }}>
          <Pizza aria-hidden="true" />
          {name}
        </span>
      ))}
    </div>
  );
}

function Grade() {
  return (
    <div className="lesson-print" data-size="large">
      <span style={{ '--i': 0 }}>12</span>
    </div>
  );
}

function List() {
  return (
    <div className="lesson-print">
      {['Lina', 'Adam', 'Sara'].map((name, index) => (
        <span key={name} style={{ '--i': index }}>
          {name}
        </span>
      ))}
      <span style={{ '--i': 3 }} data-tone="lime">
        0 warnings
      </span>
    </div>
  );
}

/** What the finished code of each lesson does. */
export const lessonOutputs = {
  pascal: Pascal,
  react: Likes,
  node: Request,
  web: Centered,
  ai: Site,
  c: Grade,
  nextjs: List,
};
