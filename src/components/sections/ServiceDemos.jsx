'use client';

import { useEffect, useReducer, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, Plus } from 'lucide-react';
import { motionAllowed } from '../motion/motionAllowed';

/* ── API Engineering: a token bucket. Five requests at once, then one more every 0.8s. ── */

const BUCKET = 5;
const SLOTS = 40;

const limiter = (state, action) => {
  if (action.type === 'refill') return { ...state, tokens: Math.min(BUCKET, state.tokens + 1) };

  const accepted = Math.min(action.count, state.tokens);
  const wall = [...state.wall];
  for (let index = 0; index < action.count; index += 1) {
    const id = state.sent + index;
    wall[id % SLOTS] = { id, ok: index < accepted, order: index };
  }
  return {
    wall,
    tokens: state.tokens - accepted,
    sent: state.sent + action.count,
    answered: state.answered + accepted,
    lastOk: accepted === action.count,
  };
};

function RateLimitDemo() {
  const [state, dispatch] = useReducer(limiter, {
    wall: Array(SLOTS).fill(null),
    tokens: BUCKET,
    sent: 0,
    answered: 0,
    lastOk: true,
  });
  const { wall, tokens, sent, answered, lastOk } = state;

  useEffect(() => {
    if (tokens === BUCKET) return undefined;
    const timer = setTimeout(() => dispatch({ type: 'refill' }), 800);
    return () => clearTimeout(timer);
  }, [tokens]);

  let status = 'It answers five at once, then slows you down.';
  if (sent > 0) status = lastOk ? '200 OK' : '429 Too Many Requests';

  return (
    <div className="demo">
      <h4 className="demo-title">Try to overload this API</h4>
      <div className="demo-wall" aria-hidden="true">
        {wall.map((entry, slot) => (
          <span key={slot} className="demo-slot">
            {entry && (
              <span
                key={entry.id}
                className="demo-hit"
                data-ok={entry.ok}
                style={{ animationDelay: `${entry.order * 22}ms` }}
              />
            )}
          </span>
        ))}
      </div>
      <dl className="demo-stats">
        <div>
          <dt><span className="demo-key" data-tone="lime" />Answered</dt>
          <dd>{answered}</dd>
        </div>
        <div>
          <dt><span className="demo-key" data-tone="coral" />Blocked</dt>
          <dd>{sent - answered}</dd>
        </div>
      </dl>
      <p className="demo-status" role="status">{status}</p>
      <div className="demo-actions">
        <button type="button" className="demo-button" onClick={() => dispatch({ type: 'send', count: 1 })}>
          Send one
        </button>
        <button type="button" className="demo-button" data-quiet onClick={() => dispatch({ type: 'send', count: 20 })}>
          Send 20 at once
        </button>
      </div>
    </div>
  );
}

/* ── Database Design: the same lookup as a full scan, then as a search through sorted keys. ── */

const ROWS = 96;

const indexPath = (target) => {
  const path = [];
  let low = 0;
  let high = ROWS - 1;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    path.push(middle);
    if (middle === target) break;
    if (middle < target) low = middle + 1;
    else high = middle - 1;
  }
  return path;
};

function IndexDemo() {
  const [lookup, setLookup] = useState({ target: null, scanned: 0, probes: [] });
  const runRef = useRef(null);

  useEffect(() => () => runRef.current?.kill(), []);

  const find = (target) => {
    runRef.current?.kill();
    const path = indexPath(target);

    if (!motionAllowed()) {
      setLookup({ target, scanned: target + 1, probes: path });
      return;
    }

    setLookup({ target, scanned: 0, probes: [] });
    const progress = { rows: 0 };
    const run = gsap.timeline({ delay: 0.15 });
    run.to(progress, {
      rows: target + 1,
      duration: 0.3 + target * 0.016,
      ease: 'none',
      onUpdate: () => setLookup({ target, scanned: Math.round(progress.rows), probes: [] }),
    });
    path.forEach((_, index) => {
      run.call(
        () => setLookup({ target, scanned: target + 1, probes: path.slice(0, index + 1) }),
        null,
        `+=${index === 0 ? 0.5 : 0.17}`
      );
    });
    runRef.current = run;
  };

  const { target, scanned, probes } = lookup;
  const finished = target !== null && probes.at(-1) === target;

  const cellState = (row) => {
    if (probes.length > 0) {
      if (row === probes.at(-1) && finished) return 'found';
      return probes.includes(row) ? 'probe' : undefined;
    }
    return row < scanned ? 'scan' : undefined;
  };

  return (
    <div className="demo">
      <h4 className="demo-title">Pick a row to look for</h4>
      <div className="demo-rows" aria-hidden="true">
        {Array.from({ length: ROWS }, (_, row) => (
          <span
            key={row}
            className="demo-row"
            data-state={cellState(row)}
            data-target={row === target || undefined}
            onClick={() => find(row)}
          />
        ))}
      </div>
      <dl className="demo-stats">
        <div>
          <dt><span className="demo-key" data-tone="coral" />No index</dt>
          <dd>{scanned}</dd>
        </div>
        <div>
          <dt><span className="demo-key" data-tone="lime" />With an index</dt>
          <dd>{probes.length}</dd>
        </div>
      </dl>
      <p className="demo-status" role="status">
        {finished
          ? `Found after ${scanned} ${scanned === 1 ? 'row' : 'rows'}, or ${probes.length} with an index.`
          : 'Rows the database has to read.'}
      </p>
      <div className="demo-actions">
        <button type="button" className="demo-button" onClick={() => find(Math.floor(Math.random() * ROWS))}>
          Find a random row
        </button>
      </div>
    </div>
  );
}

/* ── Full-Stack Delivery: one contract drives both the API and the form. ── */

const FIELDS = [
  { name: 'email', type: 'string', label: 'Email', sample: 'you@company.com' },
  { name: 'date', type: 'date', label: 'Date', sample: '14 / 09 / 2027' },
  { name: 'guests', type: 'number', label: 'Guests', sample: '4' },
  { name: 'terms', type: 'boolean', label: 'I accept the terms' },
];

function ContractDemo() {
  const [active, setActive] = useState(['email', 'date', 'guests']);

  const toggle = (name) =>
    setActive((names) => (names.includes(name) ? names.filter((item) => item !== name) : [...names, name]));

  return (
    <div className="demo">
      <h4 className="demo-title">Change the API, the form follows</h4>
      <div className="demo-fields" role="group" aria-label="Fields in the API">
        {FIELDS.map(({ name, type }) => {
          const on = active.includes(name);
          return (
            <button key={name} type="button" className="demo-field" aria-pressed={on} onClick={() => toggle(name)}>
              {on ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
              <code>{name}: {type}</code>
            </button>
          );
        })}
      </div>
      <div className="demo-stage" aria-hidden="true">
        <div className="demo-form">
          {FIELDS.map(({ name, type, label, sample }) => (
            <div key={name} className="demo-slide" data-on={active.includes(name)}>
              <div>
                {type === 'boolean' ? (
                  <span className="demo-check"><Check />{label}</span>
                ) : (
                  <span className="demo-input"><b>{label}</b>{sample}</span>
                )}
              </div>
            </div>
          ))}
          <span className="demo-submit">Book a table</span>
        </div>
      </div>
      <p className="sr-only" role="status">
        {`The form now has ${active.length} ${active.length === 1 ? 'field' : 'fields'}.`}
      </p>
    </div>
  );
}

export const serviceDemos = {
  'api-engineering': RateLimitDemo,
  'database-design': IndexDemo,
  'fullstack-delivery': ContractDemo,
};
