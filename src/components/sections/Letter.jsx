'use client';

import { useEffect, useRef, useState } from 'react';
import { Mail, Send } from 'lucide-react';

/** An envelope with a letter to finish. Sending opens the visitor's own email with it filled in. */
export default function Letter({ email, letters }) {
  const timer = useRef(null);
  const [active, setActive] = useState(0);
  const [text, setText] = useState(letters[0].body);
  const [sending, setSending] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  const { subject } = letters[active];
  const body = encodeURIComponent(text.replace(/\n/g, '\r\n'));
  const about = encodeURIComponent(subject);

  const choose = (index) => {
    setActive(index);
    // Never replace what the visitor wrote
    if (letters.some((letter) => letter.body === text) || !text.trim()) setText(letters[index].body);
  };

  // The letter slips into the envelope while the email opens, then comes back for corrections
  const send = () => {
    setSending(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSending(false), 2200);
  };

  return (
    <div className="letter" data-sending={sending}>
      <div className="letter-paper">
        <div className="letter-topics" role="group" aria-label="What is it about?">
          {letters.map(({ id, label }, index) => (
            <button key={id} type="button" aria-pressed={index === active} onClick={() => choose(index)}>
              {label}
            </button>
          ))}
        </div>
        <textarea
          aria-label="Your letter to Rami"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={8}
          spellCheck={false}
          data-lenis-prevent=""
        />
      </div>

      <div className="letter-pocket">
        <div className="letter-send">
          <a href={`mailto:${email}?subject=${about}&body=${body}`} onClick={send}>
            <Send aria-hidden="true" />
            Send by email
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${about}&body=${body}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={send}
          >
            <Mail aria-hidden="true" />
            Open in Gmail
          </a>
        </div>
        <p role="status">
          {sending ? 'Opening your email…' : 'Your email opens with the letter in it. You press send there.'}
        </p>
      </div>
    </div>
  );
}
